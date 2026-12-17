# Stage 04 evidence retention through L05

**Owner decision · 2026-12-17.** Retain implementation and independent audit evidence in an owner-controlled archive outside tracked source. The following inventory reflects the local verification during L06 and the file names reported by AGY. The private destination was independently verified during Stage 04 publication preparation. The original artifacts are outside the publication set. [Consolidated archive and verification procedure](LABOR_G04_ARCHIVE.md)

| Source | Exact scope | L06 verification |
|---|---|---|
| `tmp/l05-implementation/` | All 94 regular files. The original `SHA256SUMS` identifies the 93 payload files by relative path and SHA-256, including the two baseline import failures, behavioral RED/GREEN logs and replay overlay, oracle, coverage, Playwright report, screenshots and file inventories. Include the manifest itself. | 93/93 payload hashes matched. |
| AGY `l05-impl-audit/` | `independent-l05-probe.mjs`, `independent-l05-probe.json`, `playwright-report/`, `playwright-output/`, `initial-git-status.txt`, `final-git-status.txt`, `initial-protected.sha256`. Copy the report/output directories recursively. | Seven paths recorded in [L05 audit §16](reviews/L05_AGY_IMPLEMENTATION_REVIEW.md#16-final-git-status-and-evidence-index). The later publication check verified the private copy against its per-file checksums. |
| `tmp/l04-recovery/` and `tmp/l04-implementation/` | Entire original trees, including manifests and the previously inventoried bytecode. The recovery package depends on the original overlays. [L04 inventory](LABOR_L04_ARCHIVE.md) | 75/75 and 37/37 payload hashes matched. |
| AGY `l04-audit/` | `initial-git-status.txt`, `initial-protected.sha256`, `independent-l04-probe.mjs`, `independent-l04-probe.json`, `playwright-report/`, `playwright-output/`, `tar-inspect/`, `tar-abc/`. Copy directories recursively. | Eight paths in [L04 audit §13](reviews/L04_AGY_IMPLEMENTATION_REVIEW.md#13-final-git-status-and-evidence-index). The later publication check verified the private copy against the historical 42-entry manifest. |
| Independent implementation reports | Archived original L04 SHA-256 `79d88e4948045cc79b38472a2cfff5d3d16fa5648cf600175fe2cd308d88b2a9`; L05 SHA-256 `f11144951eb656a4d921bbd1d8c790525a9b2915690e03796b820a9afe89f9b2`. | Both archived originals matched the historical hashes. The repository contains labeled public publication copies. |


## Archive verification

The consolidated procedure uses the verified original reports from the private archive when making another preservation copy. For recovery or replay, inspect the overlay member names and follow the original evidence instructions in a disposable workspace. [Stage 04 archive inventory and verification procedure](LABOR_G04_ARCHIVE.md)
