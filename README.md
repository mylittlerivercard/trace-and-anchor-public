# Trace & Anchor – Public Transparency Pack

This repository makes Trace & Anchor auditable for MiCA, partners, and integrators. It documents the hash-only anchoring model, the MLRCOIN-O utility token, the on-chain Solana program, and the public API surface. No secrets or operational keys are present here.

## What Trace & Anchor Does
- Creates verifiable proof-of-existence for any digital payload without ever uploading the payload. Only a SHA-256 hash and metadata are anchored on-chain.
- Issues time-stamped certificates (HTML, JSON, PDF) containing the TXID, the locally computed hash, and verification instructions.
- Keeps verification reproducible: anyone can rehash the original file locally, match it with the on-chain TXID, and confirm integrity without trusting Trace & Anchor servers.

## What MLRCOIN-O Is (Utility Only)
- A utility token used as an “action credit” to trigger anchoring operations inside Trace & Anchor.
- Gas is paid in SOL separately; O is the functional meter for anchoring and related actions.
- On-chain program manages utility distribution (initialize, set price, advance phase, buy, burn unsold, set phase status) with vault/treasury controls. No staking, lending, or yield logic is present in the IDL.

## How the Hash-Only Model Works
1. Local hashing: the user computes a SHA-256 hash (`ta-sha256`) locally; the raw file never leaves the user’s device.
2. Action token spend: an O action credit is consumed off-chain to authorize the operation; SOL covers network fees.
3. On-chain anchor: the hash is embedded in a Solana memo and written with a TXID timestamp.
4. Certificate issuance: an HTML/JSON/PDF certificate is generated containing the hash, TXID, and verification steps.

## How Verification Works (Rehash + TXID)
1. Recompute SHA-256 locally on the original file.
2. Retrieve the TXID from the certificate.
3. Check the memo field of the TXID in a Solana explorer; confirm the memo hash matches your recomputed hash.
4. If they match, the certificate proves the file existed unchanged at the block time of the TXID.

## Repository Structure
- `specs/` — technical model docs (action tokens, hash-only flow, architecture, usage barometer, non-CASP posture).
- `idl/` — published Anchor IDL for the on-chain program (phase/price/vault/treasury and buy logic; no staking/lending/yield).
- `api/` — backend interface reference and examples for integrators.
- `examples/` — runnable snippets showing verification and anchoring flows.
- `certificates/` — anonymized sample certificates (HTML/JSON/PDF placeholders).
- `docs/` — public documentation (how it works, compliance, MiCA-neutral explanations).

## Frontend, Backend, Program (Pointers)
- Frontend (Next.js) lives in `traceandanchor/` (private); this repo documents flows and contract surfaces.
- Backend (Django REST) lives in `traceandanchor-backend/`; API reference is mirrored in `api/` (base URL: https://api-traceandanchor.com/).
- Solana program lives in `traceandanchor-program/`; its IDL is published in `idl/mlr_anchor_program_v2.json`.

## Public-Only: What Must Never Be Committed Here
- Private keys, seed phrases, funded wallet addresses.
- API secrets, environment files, server configs, admin credentials, treasury data, or anything operational.
- Any material that could reveal infrastructure security posture.

## Quick Integration Map
- Read `specs/hash_only_model.md` then `specs/action_token_model.md` to understand the flow and token role.
- Use `api/reference.md` (and `api/openapi.json`) to build against the REST endpoints (base: https://api-traceandanchor.com/).
- Start from `examples/verify_certificate_local_hash.js` to validate a certificate locally.
- Check `certificates/` for sample formats before integrating.
