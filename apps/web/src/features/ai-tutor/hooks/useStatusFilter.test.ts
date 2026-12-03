import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useStatusFilter } from "./useStatusFilter";

describe("a status filter", () => {
  it("starts on every status, first page, asking the query for page 0", () => {
    const { result } = renderHook(() => useStatusFilter());
    expect(result.current.status).toBe("");
    expect(result.current.page).toBe(1);
    expect(result.current.variables).toEqual({ status: "", page: 0 });
  });

  it("hands the page to the query counting from 0", () => {
    const { result } = renderHook(() => useStatusFilter());
    act(() => result.current.setPage(3));
    expect(result.current.page).toBe(3);
    expect(result.current.variables).toEqual({ status: "", page: 2 });
  });

  it("goes back to the first page when the status changes", () => {
    const { result } = renderHook(() => useStatusFilter());
    act(() => result.current.setPage(4));
    act(() => result.current.changeStatus("DRAFT"));
    expect(result.current.status).toBe("DRAFT");
    expect(result.current.page).toBe(1);
    expect(result.current.variables).toEqual({ status: "DRAFT", page: 0 });
  });

  it("goes back to the first page even when the same status is picked again", () => {
    const { result } = renderHook(() => useStatusFilter());
    act(() => result.current.changeStatus("OPEN"));
    act(() => result.current.setPage(2));
    act(() => result.current.changeStatus("OPEN"));
    expect(result.current.page).toBe(1);
  });

  it("takes a cleared selection for every status", () => {
    const { result } = renderHook(() => useStatusFilter());
    act(() => result.current.changeStatus("OPEN"));
    act(() => result.current.changeStatus(null));
    expect(result.current.status).toBe("");
  });
});
