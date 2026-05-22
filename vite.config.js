import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
export default defineConfig({
    appType: "spa",
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    server: {
        hmr: {
            overlay: false,
        },
    },
    build: {
        // Set to true in normal environments. Kept false here because the sandbox
        // we developed in could not delete previous build artifacts. Lovable / your
        // local dev machine can safely flip this back to true if desired.
        emptyOutDir: false,
    },
});
