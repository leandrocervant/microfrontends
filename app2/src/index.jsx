import ReactDOM from "react-dom/client";
import App from "./App";
import { registerSW } from "virtual:pwa-register";

registerSW();

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(<App />);
