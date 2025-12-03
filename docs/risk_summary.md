# Risk Summary (Non-Exhaustive)

This summary reflects the main categories of risk for users and integrators.
It does **not** include financial performance risk, because MLRCOIN-O is not an investment product.

## 1. Service and infrastructure risks

- Temporary unavailability of Trace & Anchor (maintenance, incident, overload).
- Congestion or disruption on the Solana network.
- Variations of Solana network fees (SOL).

Mitigation: multi-RPC setup, asynchronous anchoring queue, DRP/BCP procedures.

## 2. Cybersecurity risks

- Attacks on web portals or APIs (DDoS, injection, brute force, etc.).
- Compromise of third-party infrastructure providers.

Mitigation: WAF, CSP, rate limiting, hardened infrastructure, regular security tests.

## 3. User-side risks

- Loss of private keys or seed phrases by the user.
- Sending tokens to the wrong address.
- Misunderstanding of the purely utilitarian nature of MLRCOIN-O.

Mitigation: clear UX warnings, documentation of good practices, MiCA-safe communication.

## 4. Regulatory and legal risks

- Evolution of MiCA implementation or national rules.
- Interpretation changes by supervisory authorities.
- KYC/AML constraints that may limit access for some users.

Mitigation: regulatory monitoring, legal reviews, updates of the white paper and policies.

For a detailed matrix, see the dedicated risk annex in the white paper.
