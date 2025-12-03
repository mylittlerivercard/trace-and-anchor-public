import crypto from "crypto";
import fetch from "node-fetch";

const API_BASE = process.env.API_BASE ?? "https://api-traceandanchor.com/api";
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;
const ARTWORK_ID = process.env.ARTWORK_ID;
const FILE_PATH = process.env.FILE_PATH;

if (!ACCESS_TOKEN || !ARTWORK_ID || !FILE_PATH) {
  throw new Error("Set ACCESS_TOKEN, ARTWORK_ID, FILE_PATH env vars.");
}

async function sha256File(path) {
  const { createReadStream } = await import("fs");
  const hash = crypto.createHash("sha256");
  return new Promise((resolve, reject) => {
    const stream = createReadStream(path);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("end", () => resolve(hash.digest("hex")));
    stream.on("error", reject);
  });
}

async function main() {
  const digest = await sha256File(FILE_PATH);

  const res = await fetch(`${API_BASE}/artworks/certificate.json/${ARTWORK_ID}/`, {
    headers: { Authorization: `Bearer ${ACCESS_TOKEN}` }
  });
  if (!res.ok) throw new Error(`Certificate fetch failed: ${res.status}`);
  const cert = await res.json();

  console.log("Local hash:", digest);
  console.log("Certificate hash:", cert.hash);
  console.log("TXID:", cert.txid);

  if (cert.hash !== digest) {
    console.error("Mismatch — file does not match anchored hash.");
    process.exit(1);
  }
  console.log("Hash matches. Open TXID in a Solana explorer and confirm memo payload equals the hash above.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
