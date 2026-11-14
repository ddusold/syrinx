---
"@syrinx/nest": patch
---

`principals` now looks tokens up among the map's own properties only, so inherited names such as `toString` are no longer accepted as tokens.
