# How the System Works

Trace & Anchor lets anyone prove a digital asset existed at a given time without sending the asset itself.

1. User computes a SHA-256 hash locally.
2. Backend receives the hash + metadata, checks O action credit availability, and prepares an anchor request.
3. Hash is written into a Solana memo; TXID + block time become the immutable proof.
4. Certificate is generated (HTML/JSON/PDF) with hash, TXID, and step-by-step verification guidance.
5. Any verifier can recompute the hash locally and compare it to the memo in the TXID to confirm integrity.

Key design decisions:
- **Privacy-first**: no raw files leave the device; only hashes are processed.
- **Audit-ready**: memo payloads are public; TXIDs are traceable; IDL is published.
- **Composable**: REST API + SDK-friendly examples allow partners to embed anchoring and verification in their flows.
