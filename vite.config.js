import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ isSsrBuild }) => ({
    base: "./",
    plugins: [react()],
    build: isSsrBuild ? {} : {
        rolldownOptions: {
            input: {
                index: resolve("index.html"),
                introduction: resolve("introduction.html"),
                contract: resolve("contract.html"),
                about: resolve("about.html"),
            },
        },
    },
}));
