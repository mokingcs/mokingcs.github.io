import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo";
import "./tokens.css";
import "./ui/ui.css";
import "./app.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(<App />);
