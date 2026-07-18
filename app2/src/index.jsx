import ReactDOM from "react-dom/client";
import { SharedCounterProvider } from "shared-context";
import App from "./App";

// Este Provider só é usado quando o app2 roda standalone (via este entry).
// Quando o portal consome o app2 via Module Federation, ele importa apenas
// "./App" (veja o `exposes` no vite.config.js) e envolve com o SEU próprio
// SharedCounterProvider, então o contexto real é compartilhado entre os
// microfrontends nesse cenário.
const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(
  <SharedCounterProvider>
    <App />
  </SharedCounterProvider>
);
