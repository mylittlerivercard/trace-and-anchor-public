# Barème d’usage (A4) — O Action Credits

Consumption is expressed in O “action credits.” Values are indicative and can be adjusted by the MDB (Mécanisme de Découplage du Barème) without changing token price assumptions. Gas in SOL is separate.

| Operation | Description | O cost (indicative) | Notes |
| --- | --- | --- | --- |
| Hash-only anchor | Anchor a single SHA-256 digest with memo | 1 O | Default pathway; no file upload. |
| Batch anchor (<=10 hashes) | Multiple digests in one TX memo batch | 6 O | One TX with concatenated hashes. |
| Certificate re-issue | Regenerate HTML/JSON/PDF certificate for existing TXID | 0.25 O | Does not re-anchor. |
| Proof bundle export | Package certificate + guidance + QR | 0.5 O | No on-chain action. |
| Premium timestamp option | Add eIDAS/TSA co-signature | 2 O | Off-chain TSA cost billed separately. |
| Priority lane | Preferential anchoring SLA | 1 O | Queue priority only. |

Policy:
- O is extinguished on use; it is not recycled to circulation.
- Changes to the table are published publicly with timestamps and TXID references.
- If fiat is used, Trace & Anchor performs off-chain conversion to O; users never require custody of O.
