# Holiday source assets: provenance and quality status

The source library in `src/lib/holiday.ts` now contains **85 hand-authored SVG motif compositions** and **75 curated holiday template compositions**.

- `src/lib/holidayExpansion.ts` (pack 1) added 45 motifs and 43 templates: Diwali, Eid, Lunar New Year, Hanukkah, Kwanzaa, Day of the Dead, Thanksgiving, Holi, Easter, Mother's/Father's Day, weddings, baby showers, housewarmings, graduation, Black Friday, back-to-school, awareness campaigns, film festivals, grand openings, Oktoberfest, carnival, autumn/winter, Christmas, Valentine's Day, New Year, remembrance, Pride, Earth Day, Canada Day and summer retail.
- `src/lib/holidayExpansion2.ts` (pack 2) added 20 motifs and 20 templates for St Patrick's Day, Cinco de Mayo, Ramadan nights, Mid-Autumn, Bastille Day, Lunar New Year prosperity, Thanksgiving pie socials, Hanukkah dreidel nights, Kwanzaa first fruits, Valentine lockets, Easter baskets, spring markets, winter solstice, summer beach series, harvest markets, back-to-school fairs, retirement, book launches, gallery openings and pet adoption.

These are source records, not 100,000 assets, not a certified uniqueness count for the procedural catalog, and not automatically approved for commercial distribution.

`src/lib/assetQuality.ts` provides stable provenance records and a technical gate for SVG structure, unsafe/external references, and exact or paint-only duplicate structures within the checked batch. Every expansion element has an explicit taxonomy record (category, subcategory, region, keywords, intended use) so search and disclosure text stay accurate. The gate deliberately never publishes or legally clears an asset. Every item remains `pending-human-review`; commercial use remains `not-cleared`. It records creation date as unknown because source dates were not captured. There is no identified project asset license or contributor agreement in the repository.

Motifs are authored in the repository without downloaded artwork. This statement is provenance context, not a copyright guarantee, clearance, or license grant. Third-party component/font/dependency licenses and possible similarity to existing work need separate review. Cultural appropriateness requires human regional review; the presence of a Diwali, Eid, Lunar New Year, or Canada-themed item does not certify cultural accuracy.

## Current automated checks

Run `npm run test:library` to validate the current source batch and fixtures. Current result: **85/85 SVG structure checks passed, 75/75 basic template metadata checks passed, no exact or paint-only structural duplicates, and every curated template resolves its referenced element.** The automated comparison is not perceptual image similarity and cannot assess originality, composition quality, trademark resemblance, or cultural respect.

Independent raster QC (jsdom + `@resvg/resvg-js`, no browser required) renders the whole library and the generated catalog:

- all 85 elements and 425 catalog motifs render with non-trivial ink coverage (no blank or degenerate artwork);
- all 75 curated templates and one template per catalog kind (62 kinds sampled) serialize to valid SVG with visible copy;
- contact sheets are regenerated from `scripts/.tmp/qc/*.mjs` and reviewed by eye before release.

The app presents template previews as inline SVG produced by the same Fabric renderer used to materialize the design, with a canvas-free fallback scene renderer, backdrop control, and zoom. Elements have a separate vector-source preview with zoom and checker/light/dark backgrounds. No inline preview rendering path depends on an `<img>` decode, which is what previously produced blank white previews. Neither feature substitutes for external export verification.

For audit findings, the phase report, and release blockers see `docs/PRODUCTION-AUDIT-AND-RELEASE.md`.
