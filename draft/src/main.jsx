import { createRoot } from "react-dom/client";
import App from "./App";
import "../../src/style.css";

// Шаг 1. Оберни App в BrowserRouter.
createRoot(document.getElementById("root")).render(<App />);
