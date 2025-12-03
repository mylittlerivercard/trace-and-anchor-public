# API Reference (Trace & Anchor Backend)

Base URL:
- Production: `https://api-traceandanchor.com/api/`

Authentication: JWT (access + refresh) via SimpleJWT. All protected routes expect `Authorization: Bearer <access_token>`.

## Auth (`/api/auth/`)
- `POST /register/` — create account (`email`, `password`, optional profile fields).
- `POST /token/` — obtain `{access, refresh}`.
- `POST /refresh/` — rotate access token.
- `POST /logout/` — blacklist refresh token.
- `POST /verify/` + `/verify/code/` + `/verify/resend/` — email verification.
- `GET /account/me/` — current user profile.
- `POST /account/password/` — change password (authenticated).
- `POST /account/password/request/` → `POST /password/reset/` — password reset flow.
- `POST /account/avatar/` — upload avatar.
- `POST /account/phone/request/` → `/account/phone/verify/` — phone verification.
- Social: `POST /social/google/`, `/social/google/code/`, `/social/facebook/`.

## Anchoring & Certificates (`/api/artworks/`)
- `POST /anchor-hash/` — submit a SHA-256 digest + metadata; consumes an action credit and anchors via Solana memo.
- `POST /anchor-embed/` — single-use embed flow (hash-only).
- `GET /mine/` — list anchors for the authenticated user.
- `GET /certificate/{artwork_id}/` — HTML certificate.
- `GET /certificate.pdf/{artwork_id}/` — PDF certificate.
- `GET /certificate.json/{artwork_id}/` — JSON certificate payload.
- `GET /datasure.tsr/{artwork_id}/` — optional TSA timestamp artifact.

## Billing (`/api/payments/`)
- `GET /status/` — billing status.
- `GET /me/` — current plan/entitlements.
- `POST /free/select/` — activate free plan.
- Revolut integration: `POST /revolut/checkout/`, `/revolut/confirm/`, webhook at `/revolut/webhook/`.

## Referrals (`/api/referrals/`)
- `GET /link/`, `GET /summary/`, `GET /history/`, `POST /withdraw/`.

## Support (`/api/contact/`)
- `POST /submit/` — contact form.
- `POST /subscribe/` — newsletter/updates.

## Blog (`/api/blog/`)
- `GET /posts/` — list published posts (read-only).

## Example: Anchor a Hash
```bash
curl -X POST "https://api-traceandanchor.com/api/artworks/anchor-hash/" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "hash": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae",
    "filename": "hello.txt",
    "metadata": {"description": "Sample anchor from docs"}
  }'
```
Response (simplified):
```json
{
  "artwork_id": "uuid",
  "txid": "5Cj...f9",
  "hash": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae",
  "anchored_at": "2025-12-03T22:40:00Z"
}
```

## OpenAPI
If provided, `api/openapi.json` mirrors this reference for tooling and client generation.
