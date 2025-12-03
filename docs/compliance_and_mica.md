# Compliance & MiCA Notes

This repository is built to satisfy transparency expectations for MiCA Title II (utility tokens):

- **Non-financial positioning**: MLRCOIN-O is an action meter, not an investment instrument.
- **Open interfaces**: the Anchor IDL and API references are published so auditors can review all instructions (phase/price/buy/burn/vault) and confirm there is no staking/lending/yield logic.
- **Data minimization**: only hashes and public TXIDs are stored; no personal data is required to verify.
- **Operational separation**: any fiat/O conversions are performed off-chain; Trace & Anchor does not provide exchange or custody.
- **Documentation discipline**: no private keys, server configs, or treasury data are present in this repo.

MiCA mapping highlights:
- Article 15 (white paper clarity): this README + specs provide clear description of functionality and risks.
- Article 20 (technology neutrality): verification uses public TXID + hash; no vendor lock-in.
- Article 70+ (CASP perimeter): design avoids custody and exchange services; see `specs/non_casp_neutrality.md`.
