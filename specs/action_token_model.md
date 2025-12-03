# Action-Token Model (Utility-Only)

This document explains how MLRCOIN-O is used as a purely technical usage unit
inside Trace & Anchor.

## 1. Principle

For certain operations, the backend records a **technical transfer** of MLRCOIN-O
between internal operational wallets controlled by DMMF.

Examples of actions:

- recording a standard anchoring,
- recording a CIVICA action,
- issuing an advanced certificate with extended metadata.

Each action consumes a predefined number of units `O` (see barometer A4 in the white paper).

## 2. Characteristics

- Transfers occur only between **internal technical wallets** (see Annex A11):
  - WOO - operational treasury for O-tokens,
  - WOF - operational wallet used in the Action-token model.
- No user funds are held by DMMF.
- No trading, staking, lending or liquidity logic is implemented.
- MLRCOIN-O does **not** pay network fees (gas); gas is paid in SOL only.

The Action-token model is therefore:

- **fully deterministic** (1 action -> N units),
- **fully technical** (internal accounting of usage),
- **non-financial** (no yield, no return, no price mechanics).
