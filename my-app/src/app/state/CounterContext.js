"use client";

import { createContext, useState } from "react";

export const CounterContext = createContext();

export function CounterProvider({ children }) {
  const [sharedCount, setSharedCount] = useState(0);

  const increment = () => setSharedCount((c) => c + 1);

  return (
    <CounterContext.Provider value={{ sharedCount, increment }}>
      {children}
    </CounterContext.Provider>
  );
}
