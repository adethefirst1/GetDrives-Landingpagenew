import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const CONSOLE_DIR = "gd-console";
const CONSOLE_PATH = `/${CONSOLE_DIR}`;

function resolveAdminRoot() {
  const distAdmin = path.join(rootDir, "dist", CONSOLE_DIR);
  const publicAdmin = path.join(rootDir, "public", CONSOLE_DIR);
  if (existsSync(path.join(distAdmin, "index.html"))) return distAdmin;
  if (existsSync(path.join(publicAdmin, "index.html"))) return publicAdmin;
  return null;
}

function serveAdminDashboard() {
  function middleware(req, res, next) {
    const url = req.url || "";
    if (!url.startsWith(CONSOLE_PATH)) return next();
    if (url.startsWith(`${CONSOLE_PATH}/api-proxy`)) return next();

    const adminRoot = resolveAdminRoot();
    if (!adminRoot) return next();

    const pathname = decodeURIComponent(url.split("?")[0] || CONSOLE_PATH);
    const isAdminRoot = pathname === CONSOLE_PATH || pathname === `${CONSOLE_PATH}/`;
    const relativePath = isAdminRoot ? "" : pathname.replace(/^\/gd-console\//, "");
    const filePath = relativePath ? path.join(adminRoot, relativePath) : "";

    if (filePath && existsSync(filePath) && statSync(filePath).isFile()) {
      return next();
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    createReadStream(path.join(adminRoot, "index.html")).pipe(res);
  }

  return {
    name: "serve-admin-dashboard",
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), serveAdminDashboard()],
  server: {
    proxy: {
      "/gd-console/api-proxy": {
        target: "https://getdrivesproject.com",
        changeOrigin: true,
        secure: false,
        rewrite: (requestPath) => requestPath.replace(/^\/gd-console\/api-proxy/, ""),
      },
    },
  },
  preview: {
    proxy: {
      "/gd-console/api-proxy": {
        target: "https://getdrivesproject.com",
        changeOrigin: true,
        secure: false,
        rewrite: (requestPath) => requestPath.replace(/^\/gd-console\/api-proxy/, ""),
      },
    },
  },
});
