// Local verification of a Trace & Anchor certificate using only hash + TXID
import crypto from "crypto";
import fs from "fs";

// Replace with your file path and certificate JSON
const FILE_PATH = process.env.FILE_PATH ?? "./sample.bin";
const CERT_PATH = process.env.CERT_PATH ?? "./certificate.json";

function sha256File(path) {
  const hash = crypto.createHash("sha256");
  const data = fs.readFileSync(path);
  hash.update(data);
  return hash.digest("hex");
}

function main() {
  const fileHash = sha256File(FILE_PATH);
  const cert = JSON.parse(fs.readFileSync(CERT_PATH, "utf8"));

  console.log("Local hash:      ", fileHash);
  console.log("Certificate hash:", cert.hash);
  console.log("TXID:            ", cert.txid);

  if (fileHash !== cert.hash) {
    console.error("Mismatch: file does not match anchored hash.");
    process.exit(1);
  }

  console.log("Hash matches. Open TXID in a Solana explorer and confirm memo payload equals the hash above.");
}

main();
