import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { pages } from "./pages.jsx";

export const pageNames = Object.keys(pages);
export const render = (page) => renderToString(<App page={page} />);
