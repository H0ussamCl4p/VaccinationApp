function useLocalStorage<T>(key: string) {
  function getValue() {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw == null) return null;
      // Guard against accidental storage of literal 'undefined' or empty string
      if (raw === "undefined" || raw === "null" || raw.trim() === "")
        return null;
      // Fast-path for primitives we might have stored intentionally
      if (
        raw[0] !== "{" &&
        raw[0] !== "[" &&
        raw[0] !== '"' &&
        raw !== "true" &&
        raw !== "false" &&
        !/^[-+]?\d/.test(raw)
      ) {
        // Not JSON structural char and not a primitive token → treat as plain string
        return raw as unknown as T;
      }
      return JSON.parse(raw) as T;
    } catch (error) {
      console.error("[useLocalStorage] parse error for key", key, error);
      return null;
    }
  }

  const setValue = (value: T) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  const removeValue = () => {
    window.localStorage.removeItem(key);
  };

  return { value: getValue(), setValue, getValue, removeValue };
}

export default useLocalStorage;
