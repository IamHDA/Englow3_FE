import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = new URL(
  process.env.PERFORMANCE_BASE_URL ?? "http://127.0.0.1:3001",
);
if (!["localhost", "127.0.0.1"].includes(base.hostname))
  throw new Error("Use an isolated local production server for this benchmark");
const profile = mkdtempSync(join(tmpdir(), "englow-performance-"));
const chrome = spawn(
  process.env.CHROME_BINARY ??
    (process.platform === "win32"
      ? "C:/Program Files/Google/Chrome/Application/chrome.exe"
      : "/usr/bin/google-chrome"),
  [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-background-networking",
    "--remote-debugging-port=0",
    "--remote-debugging-address=127.0.0.1",
    `--user-data-dir=${profile}`,
    "about:blank",
  ],
  { windowsHide: true, stdio: "ignore" },
);
let launchError;
chrome.on("error", (error) => {
  launchError = error;
});
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
let socket;
let next = 0;
const calls = new Map();
const errors = new Map();
function call(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++next,
      timer = setTimeout(() => {
        calls.delete(id);
        reject(new Error(`CDP timeout: ${method}`));
      }, 30000);
    calls.set(id, { resolve, reject, timer });
    socket.send(
      JSON.stringify({
        id,
        method,
        params,
        ...(sessionId ? { sessionId } : {}),
      }),
    );
  });
}
try {
  let address;
  for (let i = 0; i < 100; i++) {
    if (launchError) throw launchError;
    try {
      // Read only the endpoint created by this process's fresh profile. A fixed
      // port could attach to (and later close) somebody else's Chrome instance.
      const [port, endpoint] = readFileSync(
        join(profile, "DevToolsActivePort"),
        "utf8",
      )
        .trim()
        .split(/\r?\n/);
      if (!/^\d+$/.test(port) || !endpoint?.startsWith("/devtools/browser/"))
        throw new Error("Invalid owned Chrome endpoint");
      address = `ws://127.0.0.1:${port}${endpoint}`;
      break;
    } catch {
      await delay(100);
    }
  }
  if (!address) throw new Error("Headless Chrome did not start");
  socket = new WebSocket(address);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });
  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    const pending = calls.get(data.id);
    if (pending) {
      clearTimeout(pending.timer);
      calls.delete(data.id);
      data.error
        ? pending.reject(new Error(data.error.message))
        : pending.resolve(data.result);
    } else if (data.method === "Runtime.exceptionThrown") {
      const list = errors.get(data.sessionId);
      if (list) list.push(data.params.exceptionDetails.text);
    } else if (
      data.method === "Network.responseReceived" &&
      data.params.response.status >= 400
    ) {
      const list = errors.get(data.sessionId);
      if (list)
        list.push(
          `HTTP ${data.params.response.status} ${new URL(data.params.response.url).pathname}`,
        );
    }
  };
  const samples = [];
  for (const device of process.env.PERFORMANCE_DEVICE
    ? [process.env.PERFORMANCE_DEVICE]
    : ["desktop", "mobile"]) {
    for (const path of process.env.PERFORMANCE_PATH
      ? [process.env.PERFORMANCE_PATH]
      : ["/", "/welcome", "/auth/login"]) {
      const destination = new URL(path, base);
      if (destination.origin !== base.origin)
        throw new Error(
          "Benchmark paths must stay on the isolated local server",
        );
      const { targetId } = await call("Target.createTarget", {
        url: "about:blank",
      });
      const { sessionId } = await call("Target.attachToTarget", {
        targetId,
        flatten: true,
      });
      errors.set(sessionId, []);
      await call("Page.enable", {}, sessionId);
      await call("Page.bringToFront", {}, sessionId);
      await call("Runtime.enable", {}, sessionId);
      await call("Network.enable", {}, sessionId);
      await call(
        "Network.setCacheDisabled",
        { cacheDisabled: true },
        sessionId,
      );
      await call(
        "Emulation.setDeviceMetricsOverride",
        {
          width: device === "mobile" ? 390 : 1280,
          height: device === "mobile" ? 844 : 900,
          deviceScaleFactor: device === "mobile" ? 2 : 1,
          mobile: device === "mobile",
        },
        sessionId,
      );
      await call(
        "Emulation.setCPUThrottlingRate",
        { rate: device === "mobile" ? 4 : 1 },
        sessionId,
      );
      if (device === "mobile")
        await call(
          "Network.emulateNetworkConditions",
          {
            offline: false,
            latency: 150,
            downloadThroughput: 1600000 / 8,
            uploadThroughput: 750000 / 8,
          },
          sessionId,
        );
      await call(
        "Page.addScriptToEvaluateOnNewDocument",
        {
          source: `window.__perf={lcp:0,cls:0};new PerformanceObserver(l=>{for(const e of l.getEntries()){window.__perf.lcp=e.startTime;window.__perf.lcpElement=e.element?.tagName+"."+e.element?.className;}}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__perf.cls+=e.value;}).observe({type:'layout-shift',buffered:true});`,
        },
        sessionId,
      );
      await call("Page.navigate", { url: destination.href }, sessionId);
      let complete = false;
      for (let i = 0; i < 150; i++) {
        const r = await call(
          "Runtime.evaluate",
          {
            // Page.navigate may return before the new document commits; the old
            // about:blank document is also 'complete', so check the navigation.
            expression: `location.href === ${JSON.stringify(destination.href)} && document.readyState === 'complete' && performance.getEntriesByType('navigation')[0]?.loadEventEnd > 0`,
            returnByValue: true,
          },
          sessionId,
        );
        if (r.result.value === true) {
          complete = true;
          break;
        }
        await delay(200);
      }
      if (!complete)
        throw new Error(`Document did not finish loading: ${path}`);
      await delay(2000);
      if (process.env.PERFORMANCE_SCREENSHOT && process.env.PERFORMANCE_PATH) {
        const screenshot = await call(
          "Page.captureScreenshot",
          { format: "png" },
          sessionId,
        );
        writeFileSync(
          process.env.PERFORMANCE_SCREENSHOT,
          Buffer.from(screenshot.data, "base64"),
        );
      }
      const result = await call(
        "Runtime.evaluate",
        {
          expression: `JSON.stringify({ttfbMs:performance.getEntriesByType('navigation')[0]?.responseStart,domContentLoadedMs:performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd,lcpMs:window.__perf?.lcp,lcpElement:window.__perf?.lcpElement,cls:window.__perf?.cls,jsEncodedBytes:performance.getEntriesByType('resource').filter(r=>r.initiatorType==='script').reduce((n,r)=>n+r.encodedBodySize,0),title:document.title})`,
          returnByValue: true,
        },
        sessionId,
      );
      const measured = JSON.parse(result.result.value);
      if (!(measured.lcpMs > 0) || !(measured.jsEncodedBytes > 0))
        throw new Error(`Missing paint/resource data: ${device} ${path}`);
      samples.push({
        device,
        path,
        ...measured,
        pageErrors: errors.get(sessionId),
      });
      await call("Target.closeTarget", { targetId });
    }
  }
  console.log(
    JSON.stringify(
      {
        kind: "local production browser samples; not field p75 or a before/after timing comparison",
        conditions: {
          desktop: "unthrottled",
          mobile: "390x844, CPU 4x, 150ms RTT, 1.6Mbps down, 0.75Mbps up",
          browserCache: "disabled",
          backend: "already running local test database",
        },
        samples,
      },
      null,
      2,
    ),
  );
  if (samples.some((sample) => sample.pageErrors.length)) process.exitCode = 1;
} finally {
  if (socket?.readyState === WebSocket.OPEN) {
    await call("Browser.close").catch(() => {});
    socket.close();
  }
  if (chrome.exitCode === null) chrome.kill();
}
