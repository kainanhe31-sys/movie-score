import crypto from "node:crypto";
import http from "node:http";

import next from "next";
import cron from "node-cron";

const dev = process.env.NODE_ENV === "development";
const host = process.env.HOST || "0.0.0.0";
const port = Number.parseInt(process.env.PORT || "3000", 10);

process.env.INTERNAL_SYNC_TOKEN ||= crypto.randomUUID();

const app = next({ dev, hostname: host, port });
const handle = app.getRequestHandler();

let syncInFlight = false;

async function triggerSync(reason) {
  if (syncInFlight || process.env.AUTO_SYNC_ENABLED === "false") {
    return;
  }

  syncInFlight = true;

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/internal/sync`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-internal-sync-token": process.env.INTERNAL_SYNC_TOKEN,
      },
      body: JSON.stringify({ reason }),
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(payload.message || `Sync failed with status ${response.status}`);
    }

    console.log("[sync]", payload.message || `${reason} sync completed`);
  } catch (error) {
    console.error("[sync]", error);
  } finally {
    syncInFlight = false;
  }
}

await app.prepare();

http.createServer((request, response) => handle(request, response)).listen(port, host, () => {
  console.log(`> CinePulse ready on http://${host}:${port}`);

  if (process.env.AUTO_SYNC_ENABLED !== "false") {
    void triggerSync("startup");

    const schedule = process.env.SYNC_CRON || "0 */6 * * *";
    cron.schedule(schedule, () => {
      void triggerSync("cron");
    });

    console.log(`[sync] scheduled with "${schedule}"`);
  }
});
