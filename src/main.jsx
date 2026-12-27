import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router";
import App from "./App";
import "./style.css";

// GitHub Pages отдаёт один HTML-файл для всех адресов после #.
const Router = import.meta.env.MODE === "pages" ? HashRouter : BrowserRouter;

createRoot(document.getElementById("root")).render(
  <Router>
    <App />
  </Router>
);
