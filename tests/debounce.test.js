import { act, renderHook } from "@testing-library/react";
import useDebounce from "../frontend/src/hooks/useDebounce";

test("typing again cancels the previous search", () => {
  vi.useFakeTimers();
  const { result, rerender } = renderHook(value => useDebounce(value), { initialProps: "" });
  rerender("s");
  act(() => vi.advanceTimersByTime(200));
  rerender("squat");
  act(() => vi.advanceTimersByTime(200));
  expect(result.current).toBe("");
  act(() => vi.advanceTimersByTime(100));
  expect(result.current).toBe("squat");
  vi.useRealTimers();
});
