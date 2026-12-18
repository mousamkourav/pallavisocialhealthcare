// Local server: `npm run dev:api` (API only, Vite serves the frontend) or `npm start` after `npm run build`
// (serves the built site too, for non-Vercel hosting).
import "./env.js";
import fs from "node:fs";
import path from "node:path";
import express from "express";
import app from "./app.js";

const dist = path.resolve("dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { index: false, maxAge: "1h" }));
  app.get(/^(?!\/api\/).*/, (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

const port = Number(process.env.PORT) || 5050;
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
