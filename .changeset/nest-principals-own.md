---
"@syrinx/core": minor
"@syrinx/nest": patch
---

Core exports `bearerPrincipals(map)`, a demo authenticator that maps `Authorization: Bearer <token>` to a principal: no header is anonymous, an unknown token is refused, and only the map's own properties are tokens. `@syrinx/nest`'s `principals` now uses it, so inherited names such as `toString` are no longer accepted as tokens.
