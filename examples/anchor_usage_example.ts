/**
 * Minimal TypeScript example that anchors a SHA-256 hash and prints the TXID.
 */
import crypto from "crypto";
import fs from "fs";
import fetch from "node-fetch";

const API_BASE = process.env.API_BASE ?? "https://api-traceandanchor.com/api";
const ACCESS_TOKEN = process.env.ACCESS_TOKEN ?? "";
const FILE_PATH = process.env.FILE_PATH ?? "./sample.bin";

if (!ACCESS_TOKEN) {
  throw new Error("Set ACCESS_TOKEN env var with a valid JWT access token.");
}

const digest = crypto.createHash("sha256").update(fs.readFileSync(FILE_PATH)).digest("hex");

async function anchor() {
  const res = await fetch(`${API_BASE}/artworks/anchor-hash/`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${ACCESS_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      hash: digest,
      filename: FILE_PATH,
      metadata: { source: "public-repo-example" }
    })
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Anchor failed (${res.status}): ${text}`);
  }

  const body = await res.json();
  console.log("Anchored hash:", digest);
  console.log("TXID:", body.txid);
  console.log("Certificate JSON URL:", `${API_BASE}/artworks/certificate.json/${body.artwork_id}/`);
}

anchor().catch((err) => {
  console.error(err);
  process.exit(1);
});
