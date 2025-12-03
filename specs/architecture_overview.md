# Architecture Overview

## 1. Components

- **Frontend / Portal** - user interface for manual anchoring and certificate retrieval.
- **Backend API** - handles requests, queues anchoring operations, generates certificates.
- **Anchoring Worker** - sends transactions to Solana through multiple RPC providers.
- **Solana Program** (`mlr_anchor_program_v2`) - manages on-chain records.
- **Storage** - stores certificate metadata and logs (no source files).

## 2. Flow (simplified)

1. User computes local TA-SHA256 hash.
2. User sends hash to backend via HTTPS.
3. Backend enqueues an anchoring task.
4. Anchoring worker:
   - builds a Solana transaction (hash in memo or PDA),
   - signs with the backend signer,
   - pays gas in SOL,
   - sends transaction.
5. Once confirmed:
   - backend generates a certificate (HTML / PDF / JSON),
   - certificate is made available to the user.

## 3. Optional layers

- FranceConnect+ (identity verification).
- Qualified timestamp via QTSP (eIDAS).
- Commissaire de Justice intervention.

These are additive layers and do not alter the core architecture.
