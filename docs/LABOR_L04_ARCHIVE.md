# L04 evidence retention

**Owner decision · 2026-12-17.** Retain recovery and AGY’s independent implementation evidence in an owner-controlled archive outside the repository. Preserve the source trees. The instructions below are for making and checking a private copy. The private destination was independently verified during Stage 04 publication preparation.

| Source | Exact inventory or reference | Verification at closure |
|---|---|---|
| `tmp/l04-recovery/` | `SHA256SUMS` enumerates 75 payload files by relative path and SHA-256, including all 12 L04 screenshots, test logs, replay overlay, oracles, coverage, Git inventories and Playwright reports. Copy those 75 files, the manifest itself and the unmanifested `__pycache__/decimal.cpython-314.pyc` generated during recovery. | 75/75 manifest entries verified. 77 regular files observed including the manifest and bytecode. |
| `tmp/l04-implementation/` | Companion directory required by the recovery replay. Its `SHA256SUMS` enumerates 37 files including the original logs, three RED replay overlays, original overlay files, baseline hashes and the audit-boundary oracle. Keep the manifest too. | 37/37 verified. The manifest was generated during recovery. The original session inventory did not survive the interruption. |
| AGY `l04-audit/` | `initial-git-status.txt`, `initial-protected.sha256`, `independent-l04-probe.mjs`, `independent-l04-probe.json`, `playwright-report/`, `playwright-output/`, `tar-inspect/` and `tar-abc/`. Preserve each listed directory recursively. | The implementation review §13 identifies these eight paths. The later publication check verified all 42 entries in the historical AGY inventory at the private destination. |
| `docs/reviews/L04_AGY_IMPLEMENTATION_REVIEW.md` | Archived original SHA-256 `79d88e4948045cc79b38472a2cfff5d3d16fa5648cf600175fe2cd308d88b2a9`. | The archived original matched the historical hash. The repository path contains the labeled public publication copy. |

See [AGY’s evidence index](reviews/L04_AGY_IMPLEMENTATION_REVIEW.md#13-final-git-status-and-evidence-index) and the local recovery package’s replay instructions. The replay package is outside the publication set. The status of the original, reconstructed and independently rerun evidence is recorded in the [closure](../PROGRESS.md#stage-04--l04-formal-owner-closure). The public inventory and the procedure for verifying the external copy are in the [G04 archive guide](LABOR_G04_ARCHIVE.md).


## Archive verification

The consolidated procedure uses the verified original reports from the private archive when making another preservation copy. For recovery or replay, inspect the overlay member names and follow the original evidence instructions in a disposable workspace. [Stage 04 archive inventory and verification procedure](LABOR_G04_ARCHIVE.md)
