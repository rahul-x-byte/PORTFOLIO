const http = require("http");
const fs = require("fs");
const path = require("path");

const preferredPort = Number(process.env.PORT) || 3000;
const rootDir = path.resolve(__dirname, "..");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function resolveFile(requestUrl) {
  const parsedUrl = new URL(requestUrl, `http://localhost:${preferredPort}`);
  const cleanPath = decodeURIComponent(parsedUrl.pathname);
  const filePath = cleanPath === "/" ? "/portfolio.html" : cleanPath;
  const resolvedPath = path.resolve(rootDir, `.${filePath}`);

  if (!resolvedPath.startsWith(rootDir)) {
    return null;
  }

  return resolvedPath;
}

function createServer() {
  return http.createServer((req, res) => {
    const filePath = resolveFile(req.url);

    if (!filePath) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
      res.end(content);
    });
  });
}

function listen(port, attempts = 0) {
  const server = createServer();

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE" && attempts < 10) {
      const nextPort = port + 1;
      console.log(`Port ${port} is busy. Trying ${nextPort}...`);
      listen(nextPort, attempts + 1);
      return;
    }

    throw error;
  });

  server.listen(port, () => {
    console.log(`Portfolio server running at http://localhost:${port}`);
  });
}

listen(preferredPort);
