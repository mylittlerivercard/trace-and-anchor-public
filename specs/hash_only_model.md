# Hash-Only Model

Trace & Anchor is designed around a strict **hash-only** philosophy.

## 1. Local hash computation

- The user computes a TA-SHA256 hash on their own device.
- The original file is never uploaded to the service.

## 2. Data sent to the backend

The backend only receives:

- the hash (binary or hex),
- optional technical metadata (filename, MIME type, etc.), if provided,
- authentication data for the user account.

No content, no attachments, no raw document is processed.

## 3. Implications for privacy

- The hash is **irreversible** and, on its own, does not allow reconstruction of the file.
- Under normal conditions, the hash does **not** constitute personal data.
- The model is aligned with the **data minimisation** principle of the GDPR.

This is a core design decision and a key difference from many storage-based systems.
