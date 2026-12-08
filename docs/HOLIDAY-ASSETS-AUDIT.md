# Holiday source assets: provenance and quality status

The source library in `src/lib/holiday.ts` contains **20 hand-authored SVG motif compositions** and **12 curated holiday template compositions** (8 source motifs and 4 template compositions were added in this turn). These are source records, not 100,000 assets, not a certified uniqueness count for the procedural catalog, and not automatically approved for commercial distribution.

`src/lib/assetQuality.ts` provides stable provenance records and a technical gate for SVG structure, unsafe/external references, and exact or paint-only duplicate structures within the checked batch. The gate deliberately never publishes or legally clears an asset. Every item remains `pending-human-review`; commercial use remains `not-cleared`. It records creation date as unknown because source dates were not captured. There is no identified project asset license or contributor agreement in the repository.

Motifs are authored in the repository without downloaded artwork. This statement is provenance context, not a copyright guarantee, clearance, or license grant. Third-party component/font/dependency licenses and possible similarity to existing work need separate review. Cultural appropriateness requires human regional review; the presence of a Diwali, Lunar New Year, or Canada-themed item does not certify cultural accuracy.

## Current automated checks

Run `npm run test:library` to validate the current source batch and fixtures. Current result: 20/20 SVG structure checks passed, 12/12 basic template metadata checks passed, and no exact or paint-only structural duplicates were detected within this batch. The automated comparison is not perceptual image similarity and cannot assess originality, composition quality, trademark resemblance, or cultural respect.

The app now presents a vector-source preview for holiday elements with zoom and checker/light/dark backgrounds. Template previews continue using the same Fabric renderer used to materialize the design. Neither feature substitutes for external export verification.

For audit findings, the phase report, and release blockers see `docs/PRODUCTION-AUDIT-AND-RELEASE.md`.
