# Integration Checklist (Partners & Auditors)

- [ ] Read `specs/hash_only_model.md` and `specs/action_token_model.md`.
- [ ] Obtain API base URL and public endpoints; confirm no secrets are needed beyond bearer tokens.
- [ ] Implement login/refresh/logout against `/api/auth/*` (see `api/reference.md`).
- [ ] Submit a test hash, anchor it, and retrieve TXID.
- [ ] Generate and store certificate artifacts (HTML/JSON/PDF).
- [ ] Rehash locally and compare with memo content in the TXID.
- [ ] Record TXID + UTC time in your own system for audit trails.
- [ ] Confirm no private keys or treasury data are exchanged during the flow.
