import { createRoot, hydrateRoot } from "react-dom/client";
import App, { getPage } from "./App.jsx";
import "./course.css";

const container = document.querySelector("#root");
const app = <App page={getPage(window.location.pathname)} />;

if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
