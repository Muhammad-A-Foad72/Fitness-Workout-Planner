import { useEffect, useState } from "react";

/** Return the latest value after the input has been quiet for delay milliseconds. */
export default function useDebounce(value, delay = 300) {
  const [result, setResult] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setResult(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return result;
}
