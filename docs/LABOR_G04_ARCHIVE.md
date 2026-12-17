# Stage 04 private evidence archive

**Owner decision · 2026-12-17.** The owner accepted `G04-OBS-L3` and retained Stage 04 evidence in a private archive outside the repository. The publication check independently verified all 12 original reports against the pre-publication SHA-256 inventory and compared the destination files byte-for-byte with the originals. It also verified 518 files across 12 evidence trees against their copy manifests, all 339 entries in the five historical evidence manifests and the 42-entry historical L04 audit manifest. The external archival confirmation in `G04-OBS-L3` is resolved. AGY’s audit-time verdict remains `PASS WITH OBSERVATIONS`. [Owner closure](../PROGRESS.md#stage-04--formal-owner-closure) · [Independent evidence inventory](reviews/G04_AGY_FINAL_REVIEW.md#11-evidence-integrity-and-archival-status)

## Repository-local evidence

Copy each whole tree. The `SHA256SUMS` file in each tree is the exact inventory of checksummed payloads. Include the manifest itself and any files outside it.

| Source | Manifest entries verified | Regular files including manifest |
|---|---:|---:|
| `tmp/l03-r1-evidence/` | 60 | 61 |
| `tmp/l04-implementation/` | 37 | 38 |
| `tmp/l04-recovery/` | 75 | 77, including `__pycache__/decimal.cpython-314.pyc` |
| `tmp/l05-implementation/` | 93 | 94 |
| `tmp/l06-quality/` | 74 | 75 |
| Total | **339** | **345** |

Retain the manifests as originally recorded. L04 original and recovered RED/GREEN provenance and the L05 import-stop and behavioral RED/GREEN distinction are documented in the earlier archive records. [L04 archive](LABOR_L04_ARCHIVE.md) · [L05 archive](LABOR_L05_ARCHIVE.md)

## AGY scratch evidence

Use the actual AGY scratch roots from the owner’s machine. The local integration handoff lists the exact paths. The counts below are from the source inventory at closure. Copy the named trees recursively to preserve artifacts in report and output subdirectories.

| Scratch source | Regular files | Required contents and original index |
|---|---:|---|
| L03 preparation session `scratch/` | 8 | `l03_oracle.py`, `l02_fill_probe.mjs`, `l02-fill-probe/`. [Preparation review](reviews/L03_AGY_PREPARATION_REVIEW.md) |
| L03 implementation and R1 session `scratch/` | 16 | `l03_probe.ts`, `l03_oracle.py`, `l03_probe_actuals.json`, `l03_browser_probe.mjs`, `l03_browser_probe_report.json`, `l03-browser-probe/`, `l03_r1_probe.ts`, `l03_r1_probe_log.txt`, `l03_r1_browser_probe.mjs`, `l03_r1_browser_probe_report.json`, `l03-r1-browser-probe/`. [Implementation review](reviews/L03_AGY_IMPLEMENTATION_REVIEW.md) · [R1 review](reviews/L03_AGY_R1_REVIEW.md) |
| L04 preparation session `scratch/` | 2 | `l04_independent_oracle.py`, `l04_independent_oracle_output.json`. [Preparation review](reviews/L04_AGY_PREPARATION_REVIEW.md) |
| AGY `l04-audit/` | 42 | Initial and final Git status, protected checksums, `independent-l04-probe.{mjs,json}`, `playwright-report/`, `playwright-output/`, `tar-inspect/`, `tar-abc/`. Retain and verify against the 42-entry inventory in `l05-prep-audit/`. [Implementation review](reviews/L04_AGY_IMPLEMENTATION_REVIEW.md) |
| AGY `l05-prep-audit/` | 6 | Initial and final Git status, protected checksums, `l05_independent_oracle.py`, `l05_independent_oracle_output.json`, `l04-scratch-inventory.sha256`. [Preparation review](reviews/L05_AGY_PREPARATION_REVIEW.md) |
| AGY `l05-impl-audit/` | 47 | Initial and final Git status, protected checksums, `independent-l05-probe.{mjs,json}`, `playwright-report/`, `playwright-output/`. [Implementation review](reviews/L05_AGY_IMPLEMENTATION_REVIEW.md) |
| AGY `g04-audit/` | 52 | Initial and final Git status, protected checksums, both `playwright.*.config.mjs` files, `chromium-report/`, `chromium-output/`, `chromium-3005-output/`, `firefox-report/`, `firefox-output/`. [G04 evidence index](reviews/G04_AGY_FINAL_REVIEW.md#17-final-git-status-and-evidence-index) |

Use the inventories above to locate private evidence. The repository contains the methodology, fixtures and verification summaries. Logs, captures, replay payloads and temporary probes are outside the publication set. The archived originals are separate from the explicitly labeled public publication copies. The public copies retain the substantive findings and historical verdict. The verified archive scope is the inventory on this page. Other historical mentions of temporary files do not establish that those files were archived.

## Copy and verify

Save the following Bash block as a script. Run it from the project root with six arguments in order. Supply the existing private archive parent, the three legacy scratch roots in table order, the shared scratch root containing `l04-audit/`, `l05-prep-audit/`, `l05-impl-audit/` and `g04-audit/`, and the `reviews/` directory from the verified private archive. This GNU/Linux procedure creates a new directory, compares recursive path/type/link inventories and regular-file hashes, then verifies the original manifests in the copies. The procedure copies the original reports from the verified archive and checks their original SHA-256 manifest in both locations. If any check fails, retain the source and the partial copy for diagnosis. Repeat with a fresh destination child after resolving the error.

```bash
set -euo pipefail
umask 077
test "$#" -eq 6
repo=$(pwd -P)
test -f "$repo/docs/reviews/G04_AGY_FINAL_REVIEW.md"
parent=$(realpath -e -- "$1")
test -d "$parent"
case "$parent/" in
  "$repo/"*) printf '%s\n' 'Select a private archive parent outside the repository.' >&2; exit 1 ;;
esac
l03_prep=$(realpath -e -- "$2")
l03_impl=$(realpath -e -- "$3")
l04_prep=$(realpath -e -- "$4")
shared_scratch=$(realpath -e -- "$5")
original_reviews=$(realpath -e -- "$6")

packages=(l03-r1-evidence l04-implementation l04-recovery l05-implementation l06-quality)
scratch_packages=(l04-audit l05-prep-audit l05-impl-audit g04-audit)
for name in "${packages[@]}"; do
  (cd -- "$repo/tmp/$name" && sha256sum --strict --quiet -c SHA256SUMS)
done
for source in "$l03_prep" "$l03_impl" "$l04_prep" "$original_reviews" "${scratch_packages[@]/#/$shared_scratch/}"; do
  test -d "$source"
  case "$parent/" in
    "$source/"*) printf '%s\n' 'Select an archive parent outside the evidence trees.' >&2; exit 1 ;;
  esac
done
(cd -- "$shared_scratch/l04-audit" && sha256sum --strict --quiet -c ../l05-prep-audit/l04-scratch-inventory.sha256)

(cd -- "$original_reviews" && sha256sum --strict --quiet -c SHA256SUMS.original-reports)

archive=$(mktemp -d -- "$parent/devengo-stage-04-2026-12-17.XXXXXX")
printf 'Archive copy in progress: %s\n' "$archive"
inventory() {
  (cd -- "$1" && find . -printf '%y\t%P\t%l\n' | LC_ALL=C sort)
}
digest() {
  (cd -- "$1" && find . -type f -print0 | LC_ALL=C sort -z | xargs -0 -r sha256sum)
}
copy_tree() {
  local source=$1 target=$2
  test ! -e "$archive/$target"
  inventory "$source" > "$archive/$target.paths"
  digest "$source" > "$archive/$target.sha256"
  cp -aT -- "$source" "$archive/$target"
  inventory "$archive/$target" | cmp - "$archive/$target.paths"
  digest "$archive/$target" | cmp - "$archive/$target.sha256"
}

for name in "${packages[@]}"; do
  copy_tree "$repo/tmp/$name" "$name"
  (cd -- "$archive/$name" && sha256sum --strict --quiet -c SHA256SUMS)
done
copy_tree "$l03_prep" agy-l03-preparation
copy_tree "$l03_impl" agy-l03-implementation-and-r1
copy_tree "$l04_prep" agy-l04-preparation
for name in "${scratch_packages[@]}"; do
  copy_tree "$shared_scratch/$name" "$name"
done
(cd -- "$archive/l04-audit" && sha256sum --strict --quiet -c ../l05-prep-audit/l04-scratch-inventory.sha256)

copy_tree "$original_reviews" reviews
(cd -- "$archive/reviews" && sha256sum --strict --quiet -c SHA256SUMS.original-reports)
cp -p -- "$repo/docs/LABOR_G04_ARCHIVE.md" "$archive/"
cmp -- "$repo/docs/LABOR_G04_ARCHIVE.md" "$archive/LABOR_G04_ARCHIVE.md"
printf 'Verified archive copy: %s\n' "$archive"
```
