# Optional Integrations - FranceConnect+ and eIDAS TSA

These integrations are **optional layers** that can be added on top of the core Trace & Anchor proof.

## 1. Identity verification via FranceConnect+

Trace & Anchor holds an official FranceConnect / FranceConnect+ authorisation.
When enabled by the user or a partner:

- the user authenticates via FranceConnect+,
- the anchoring operation can be linked to a verified identity token,
- this adds evidential weight in contexts where the author's identity matters.

This integration:

- is optional,
- is technically separated from the MLRCOIN-O usage model,
- does not change the utility-only nature of the token,
- does not require KYC for simple use cases.

## 2. Qualified timestamp (eIDAS TSA)

For use cases requiring the highest level of date evidence:

- Trace & Anchor can be combined with a Qualified Trust Service Provider (QTSP),
- the QTSP issues a **qualified electronic timestamp** under eIDAS,
- this timestamp is associated with the Trace & Anchor proof.

The qualified timestamp:

- is issued by the QTSP, not by the blockchain,
- is independent from MLRCOIN-O,
- can be used as evidence in administrative or judicial procedures where applicable.

These optional services are described for completeness and do not introduce any financial mechanism into the model.
