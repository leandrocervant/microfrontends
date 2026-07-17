import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as ReactJsxDevRuntime from "react/jsx-dev-runtime";
import { init, loadRemote } from "@module-federation/enhanced/runtime";
import * as SharedContextLib from "shared-context";
import { SharedCounterProvider, useSharedCounter } from "shared-context";

const sharedConfig = {
  react: {
    version: "18.3.1",
    scope: "default",
    lib: () => React,
    shareConfig: {
      singleton: true,
      requiredVersion: "^18.3.1",
    },
  },
  "react-dom": {
    version: "18.3.1",
    scope: "default",
    lib: () => ReactDOM,
    shareConfig: {
      singleton: true,
      requiredVersion: "^18.3.1",
    },
  },
  "react/jsx-runtime": {
    version: "18.3.1",
    scope: "default",
    lib: () => ReactJsxRuntime,
    shareConfig: {
      singleton: true,
      requiredVersion: "^18.3.1",
    },
  },
  "react/jsx-dev-runtime": {
    version: "18.3.1",
    scope: "default",
    lib: () => ReactJsxDevRuntime,
    shareConfig: {
      singleton: true,
      requiredVersion: "^18.3.1",
    },
  },
  "shared-context": {
    version: "1.0.0",
    scope: "default",
    lib: () => SharedContextLib,
    shareConfig: {
      singleton: true,
      requiredVersion: "^1.0.0",
    },
  },
};

function App() {
  const [microfrontends, setMicrofrontends] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}microfrontends.json`)
      .then((res) => res.json())
      .then((list) => {
        init({
          name: "portal",
          remotes: list.map(({ name, entry, type }) => ({ name, entry, type })),
          shared: sharedConfig,
        });

        setMicrofrontends(
          list.map((remote) => ({
            ...remote,
            Component: lazy(() => loadRemote(`${remote.name}/${remote.expose}`)),
          }))
        );
      })
      .catch((err) => {
        console.error("Falha ao carregar a lista de microfrontends", err);
        setError(err);
      });
  }, []);

  if (error) {
    return <p>Não foi possível carregar a lista de microsites.</p>;
  }

  if (!microfrontends) {
    return <p>Carregando microsites...</p>;
  }

  return (
    <SharedCounterProvider>
      <PortalSharedCounter />
      <div className="container">
        {microfrontends.map(({ name, label, Component }) => (
          <section key={name}>
            <h2>{label}</h2>
            <Suspense fallback={<p>Carregando {label}...</p>}>
              <Component />
            </Suspense>
          </section>
        ))}
      </div>
    </SharedCounterProvider>
  );
}

function PortalSharedCounter() {
  const { count, increment } = useSharedCounter();

  return (
    <div>
      <p>Contador compartilhado (portal): {count}</p>
      <button onClick={increment}>Incrementar (portal)</button>
    </div>
  );
}

export default App;
