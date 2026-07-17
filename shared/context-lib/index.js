import React, { createContext, useContext, useState } from "react";

// Context criado uma única vez. Para funcionar entre microfrontends via
// Module Federation, este pacote precisa ser compartilhado como singleton
// tanto no portal (host) quanto em cada remote (app1, app2) - veja o
// campo "shared" nos respectivos vite.config.js / init() do portal.
const SharedCounterContext = createContext(undefined);

export function SharedCounterProvider({ children }) {
  const [count, setCount] = useState(0);

  const value = {
    count,
    increment: () => setCount((c) => c + 1),
  };

  return React.createElement(SharedCounterContext.Provider, { value }, children);
}

export function useSharedCounter() {
  const context = useContext(SharedCounterContext);

  if (context === undefined) {
    throw new Error("useSharedCounter deve ser usado dentro de um SharedCounterProvider");
  }

  return context;
}
