/**
 * Những gì một câu chép chính tả được so sánh trên đó: các từ của câu, với các
 * cách viết khác nhau của cùng một âm được gộp lại. Lời nói không có chính tả
 * cho con số, nên "nine o'clock", "9", "9:00" và "9 AM" đều là bản chép đúng của
 * cùng một âm; "thirty dollars" với "$30", "half past three" với "3:30",
 * "first" với "1st" cũng vậy.
 *
 * Đây là bản sao từng nhánh của `DictationTokenizer` phía backend. Hai bên phải
 * đổi cùng nhau, nếu không điểm hiện trên màn hình sẽ lệch điểm server lưu.
 * Bảng ca kiểm thử cũng giống nhau (`DictationTokenizerTest`).
 *
 * Mỗi token nhớ nó đến từ những từ nào của câu (`from`..`to`, chỉ số trong danh
 * sách từ đã bỏ token chỉ toàn dấu câu), để màn hình hiện đúng "3:30" người học
 * gõ cạnh "half past three" của câu, thay vì dạng chuẩn hoá.
 */
export interface DictationToken {
  key: string;
  from: number;
  to: number;
}

interface Piece extends DictationToken {
  /** Chỉ có với một số đếm nguyên. */
  value: number | null;
}

/** Dấu câu ASCII và nháy cong, như `cleanWord` và `DictationScorer`. */
const PUNCTUATION = /[!-/:-@[-`{-~‘’“”]/g;
const EDGES = /^[^a-z0-9$£€%]+|[^a-z0-9$£€%]+$/g;
const AMOUNT = String.raw`(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?`;
const CLOCK = /^(\d{1,2}):(\d{2})(am|pm|a\.m|p\.m)?$/;
const MONEY_BEFORE = new RegExp(`^([$£€])${AMOUNT}$`);
const MONEY_AFTER = new RegExp(`^${AMOUNT}([$£€])$`);
const PERCENT = new RegExp(`^${AMOUNT}%$`);
const ORDINAL = /^(\d+)(st|nd|rd|th)$/;
const HOUR_MARKER = /^(\d{1,2})(am|pm|a\.m|p\.m)$/;
const NUMBER = new RegExp(`^${AMOUNT}$`);

const UNITS: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
};
const TEENS: Record<string, number> = {
  ten: 10,
  eleven: 11,
  twelve: 12,
  thirteen: 13,
  fourteen: 14,
  fifteen: 15,
  sixteen: 16,
  seventeen: 17,
  eighteen: 18,
  nineteen: 19,
};
const TENS: Record<string, number> = {
  twenty: 20,
  thirty: 30,
  forty: 40,
  fifty: 50,
  sixty: 60,
  seventy: 70,
  eighty: 80,
  ninety: 90,
};
const SCALES: Record<string, number> = { thousand: 1_000, million: 1_000_000 };
const ORDINAL_UNITS: Record<string, number> = {
  first: 1,
  second: 2,
  third: 3,
  fourth: 4,
  fifth: 5,
  sixth: 6,
  seventh: 7,
  eighth: 8,
  ninth: 9,
};
const ORDINAL_TEENS: Record<string, number> = {
  tenth: 10,
  eleventh: 11,
  twelfth: 12,
  thirteenth: 13,
  fourteenth: 14,
  fifteenth: 15,
  sixteenth: 16,
  seventeenth: 17,
  eighteenth: 18,
  nineteenth: 19,
};
const ORDINAL_TENS: Record<string, number> = {
  twentieth: 20,
  thirtieth: 30,
  fortieth: 40,
  fiftieth: 50,
  sixtieth: 60,
  seventieth: 70,
  eightieth: 80,
  ninetieth: 90,
};
const ORDINAL_SCALES: Record<string, number> = {
  thousandth: 1_000,
  millionth: 1_000_000,
};
const CURRENCY: Record<string, string> = {
  $: "dollar",
  "£": "pound",
  "€": "euro",
};

/** Giờ 1..12 mới đi được với "half past" / "quarter to". */
const MAX_CLOCK_HOUR = 12;
/** "o'clock", "am", "pm" chỉ là dấu thời gian khi đứng sau một số nhỏ hơn số này. */
const TIME_NUMBER_LIMIT = 60;
const HALF_HOUR = 30;
const QUARTER_PAST = 15;
const QUARTER_TO = 45;

const has = (table: Record<string, number>, word: string) =>
  Object.hasOwn(table, word);

function word(key: string, index: number): Piece {
  return { key, value: null, from: index, to: index };
}

function numberPiece(value: number, from: number, to: number): Piece {
  return { key: String(value), value, from, to };
}

function amount(whole: string, fraction: string | undefined, index: number) {
  const value = Number.parseInt(whole.replaceAll(",", ""), 10);
  return fraction === undefined
    ? numberPiece(value, index, index)
    : word(`${value}${fraction}`, index);
}

function money(
  symbol: string,
  whole: string,
  fraction: string | undefined,
  index: number,
  pieces: Piece[],
) {
  const sum = amount(whole, fraction, index);
  const unit = CURRENCY[symbol];
  pieces.push(sum, word(sum.value === 1 ? unit : `${unit}s`, index));
}

function read(part: string, index: number, pieces: Piece[]) {
  const core = part.replace(EDGES, "");
  let m: RegExpMatchArray | null;
  if ((m = core.match(CLOCK))) {
    pieces.push(numberPiece(Number.parseInt(m[1], 10), index, index));
    if (m[2] !== "00") {
      pieces.push(numberPiece(Number.parseInt(m[2], 10), index, index));
    }
  } else if ((m = core.match(MONEY_BEFORE))) {
    money(m[1], m[2], m[3], index, pieces);
  } else if ((m = core.match(MONEY_AFTER))) {
    money(m[3], m[1], m[2], index, pieces);
  } else if ((m = core.match(PERCENT))) {
    pieces.push(amount(m[1], m[2], index), word("percent", index));
  } else if ((m = core.match(ORDINAL))) {
    pieces.push(word(`#${Number.parseInt(m[1], 10)}`, index));
  } else if ((m = core.match(HOUR_MARKER))) {
    pieces.push(numberPiece(Number.parseInt(m[1], 10), index, index));
  } else if ((m = core.match(NUMBER))) {
    pieces.push(amount(m[1], m[2], index));
  } else {
    const cleaned = part.replace(PUNCTUATION, "");
    if (cleaned !== "") pieces.push(word(cleaned, index));
  }
}

function pieces(text: string): Piece[] {
  const out: Piece[] = [];
  let index = 0;
  for (const raw of text.trim().split(/\s+/)) {
    if (raw.replace(PUNCTUATION, "") === "") continue;
    for (const part of raw.toLowerCase().split(/[-–—]+/)) {
      read(part, index, out);
    }
    index++;
  }
  return out;
}

type Kind = "none" | "unit" | "teen" | "tens" | "hundred" | "scale";

function classify(w: string): { kind: Kind; value: number } | null {
  if (has(UNITS, w)) return { kind: "unit", value: UNITS[w] };
  if (has(ORDINAL_UNITS, w)) return { kind: "unit", value: ORDINAL_UNITS[w] };
  if (has(TEENS, w)) return { kind: "teen", value: TEENS[w] };
  if (has(ORDINAL_TEENS, w)) return { kind: "teen", value: ORDINAL_TEENS[w] };
  if (has(TENS, w)) return { kind: "tens", value: TENS[w] };
  if (has(ORDINAL_TENS, w)) return { kind: "tens", value: ORDINAL_TENS[w] };
  if (w === "hundred" || w === "hundredth")
    return { kind: "hundred", value: 100 };
  if (has(SCALES, w)) return { kind: "scale", value: SCALES[w] };
  if (has(ORDINAL_SCALES, w))
    return { kind: "scale", value: ORDINAL_SCALES[w] };
  return null;
}

function isOrdinal(w: string) {
  return (
    has(ORDINAL_UNITS, w) ||
    has(ORDINAL_TEENS, w) ||
    has(ORDINAL_TENS, w) ||
    w === "hundredth" ||
    has(ORDINAL_SCALES, w)
  );
}

function startsSmallNumber(w: string) {
  return (
    has(UNITS, w) ||
    has(TEENS, w) ||
    has(TENS, w) ||
    has(ORDINAL_UNITS, w) ||
    has(ORDINAL_TEENS, w) ||
    has(ORDINAL_TENS, w)
  );
}

function fits(kind: Kind, last: Kind, current: number) {
  switch (kind) {
    case "unit":
      return (
        last === "none" ||
        last === "tens" ||
        last === "hundred" ||
        last === "scale"
      );
    case "teen":
    case "tens":
      return last === "none" || last === "hundred" || last === "scale";
    case "hundred":
      return (
        (last === "unit" || last === "teen" || last === "tens") && current < 100
      );
    case "scale":
      return last !== "none" && last !== "scale" && current > 0;
    case "none":
      return false;
  }
}

/** "two hundred and fifty" là 250; "five thirty" vẫn là 5 và 30. */
function numbers(input: Piece[]): Piece[] {
  const out: Piece[] = [];
  let i = 0;
  while (i < input.length) {
    const start = input[i];
    if (start.key === "zero") {
      out.push(numberPiece(0, start.from, start.to));
      i++;
      continue;
    }
    let total = 0;
    let current = 0;
    let last: Kind = "none";
    let ordinal = false;
    let j = i;
    while (j < input.length && !ordinal) {
      const w = input[j].key;
      const next = input[j + 1]?.key;
      if (
        j === i &&
        w === "a" &&
        next !== undefined &&
        (next === "hundred" || has(SCALES, next))
      ) {
        current = 1;
        last = "unit";
        j++;
        continue;
      }
      if (
        w === "and" &&
        (last === "hundred" || last === "scale") &&
        next !== undefined &&
        startsSmallNumber(next)
      ) {
        j++;
        continue;
      }
      const found = classify(w);
      if (!found || !fits(found.kind, last, current)) break;
      if (found.kind === "hundred") current *= 100;
      else if (found.kind === "scale") {
        total += current * found.value;
        current = 0;
      } else current += found.value;
      ordinal = isOrdinal(w);
      last = found.kind;
      j++;
    }
    if (last === "none") {
      out.push(start);
      i++;
      continue;
    }
    const value = total + current;
    const to = input[j - 1].to;
    out.push(
      ordinal
        ? { key: `#${value}`, value: null, from: start.from, to }
        : numberPiece(value, start.from, to),
    );
    i = j;
  }
  return out;
}

/** Cụm chỉ giờ, và những từ chỉ nói một con số là giờ hay phần trăm. */
function phrases(input: Piece[]): DictationToken[] {
  const out: Piece[] = [];
  let i = 0;
  while (i < input.length) {
    const piece = input[i];
    const { key } = piece;
    if ((key === "half" || key === "quarter") && i + 2 < input.length) {
      const relation = input[i + 1].key;
      const hour = input[i + 2].value;
      const past = relation === "past";
      const to = relation === "to" && key === "quarter";
      if (
        (past || to) &&
        hour !== null &&
        hour >= 1 &&
        hour <= MAX_CLOCK_HOUR
      ) {
        const end = input[i + 2].to;
        const h = past ? hour : hour === 1 ? MAX_CLOCK_HOUR : hour - 1;
        const minutes =
          key === "half" ? HALF_HOUR : past ? QUARTER_PAST : QUARTER_TO;
        out.push(
          numberPiece(h, piece.from, end),
          numberPiece(minutes, piece.from, end),
        );
        i += 3;
        continue;
      }
    }
    if ((key === "oclock" || key === "am" || key === "pm") && out.length > 0) {
      const previous = out[out.length - 1];
      if (previous.value !== null && previous.value < TIME_NUMBER_LIMIT) {
        out[out.length - 1] = { ...previous, to: piece.to };
        i++;
        continue;
      }
    }
    if (key === "per" && input[i + 1]?.key === "cent") {
      out.push({
        key: "percent",
        value: null,
        from: piece.from,
        to: input[i + 1].to,
      });
      i += 2;
      continue;
    }
    out.push(piece);
    i++;
  }
  return out.map(({ key, from, to }) => ({ key, from, to }));
}

export function dictationTokens(text: string): DictationToken[] {
  return phrases(numbers(pieces(text)));
}
