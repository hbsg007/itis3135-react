import { readFile, writeFile } from "node:fs/promises";
import { pageNames, render } from "../.vite-ssr/entry-server.js";

for (const page of pageNames) {
    const output = new URL("../dist/" + page + ".html", import.meta.url);
    const shell = await readFile(output, "utf8");
    const mount = '<div id="root"></div>';
    if (!shell.includes(mount)) throw new Error("Missing React mount in " + page);
    await writeFile(output, shell.replace(mount, '<div id="root">' + render(page) + "</div>"));
}
