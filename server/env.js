// Loads .env / .env.local for local scripts (Vercel injects env vars itself).
import fs from "node:fs";
for (const f of [".env.local", ".env"]) {
  if (fs.existsSync(f)) process.loadEnvFile(f);
}
