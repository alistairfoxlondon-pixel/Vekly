/**
 * Expansion pack 1: original vector motifs for worldwide holidays, cultural
 * celebrations and commercial campaigns. Everything is authored here as plain
 * SVG geometry on a 200 × 200 canvas, in the same flat, two-tone style as the
 * core collection so the pieces compose well together.
 */
const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>`;
const petals = (n: number, rx: number, ry: number, cy: number, fill: string, rot = 0) =>
  Array.from({ length: n }, (_, i) => `<ellipse cx="100" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${(360 / n) * i + rot} 100 100)"/>`).join('');

export const EXPANDED_ELEMENTS = [
  /* ---------------- Diwali & South Asia ---------------- */
  {
    id: 'diwali-rangoli', label: 'Diwali rangoli mandala',
    svg: svg(`${petals(12, 15, 30, 58, '#c2452c')}${petals(8, 12, 24, 68, '#e8a03c', 22)}<circle cx="100" cy="100" r="40" fill="#f4d79a"/><circle cx="100" cy="100" r="24" fill="#8c2f4a"/>${petals(6, 8, 15, 82, '#f7ead0')}<circle cx="100" cy="100" r="8" fill="#c2452c"/>`),
  },
  {
    id: 'diwali-marigold', label: 'Marigold garland',
    svg: svg(`<path d="M22 44 C64 76 136 76 178 44" fill="none" stroke="#4b6b3c" stroke-width="4" stroke-linecap="round"/><g>${[46, 78, 110, 142].map((x, i) => `<g transform="translate(${x} ${64 + (i % 2 ? 12 : 0)})"><circle cx="0" cy="-11" r="10" fill="#e08a2c"/><circle cx="10" cy="-4" r="10" fill="#f0a83c"/><circle cx="7" cy="9" r="10" fill="#e08a2c"/><circle cx="-7" cy="9" r="10" fill="#f0a83c"/><circle cx="-10" cy="-4" r="10" fill="#e08a2c"/><circle cx="0" cy="0" r="7" fill="#b8541f"/></g>`).join('')}</g><path d="M34 44 C30 30 20 22 8 20 C10 34 20 42 34 44z" fill="#5c7f46"/><path d="M166 44 C170 30 180 22 192 20 C190 34 180 42 166 44z" fill="#5c7f46"/>`),
  },
  /* ---------------- Eid & Ramadan ---------------- */
  {
    id: 'eid-lantern', label: 'Eid fanous lantern',
    svg: svg(`<path d="M100 8v18" stroke="#c9a24a" stroke-width="5" stroke-linecap="round"/><path d="M78 26h44v14H78z" fill="#c9a24a"/><path d="M80 40h40l20 30v58l-20 30H80l-20-30V70z" fill="#1f6f63"/><path d="M86 48h28l14 24v50l-14 24H86l-14-24V72z" fill="#f3e2b8"/><path d="M100 60c-10 13-10 26 0 38 10-12 10-25 0-38z" fill="#1f6f63"/><path d="M100 106v14" stroke="#1f6f63" stroke-width="4"/><path d="M74 120h52v7H74z" fill="#c9a24a"/><path d="m100 130 9 16-9 10-9-10z" fill="#c9a24a"/>`),
  },
  {
    id: 'eid-moon', label: 'Eid crescent and mosque arch',
    svg: svg(`<path d="M44 172V96c0-34 25-58 56-58s56 24 56 58v76z" fill="#173e46"/><path d="M58 172V98c0-27 19-46 42-46s42 19 42 46v74z" fill="#f0e4c8"/><path d="M104 44a34 34 0 1 0 22 52 28 28 0 0 1-22-52z" fill="#c99a3c"/><path d="m142 52 4 10 11 1-8 7 2 11-9-6-10 5 4-11-7-8 11-1z" fill="#c99a3c"/><path d="M84 172v-34c0-10 7-17 16-17s16 7 16 17v34z" fill="#173e46"/><path d="M100 121c-11 9-16 20-16 33v18h32v-18c0-13-5-24-16-33z" fill="#173e46"/><path d="M40 176h120" stroke="#173e46" stroke-width="6" stroke-linecap="round"/>`),
  },
  /* ---------------- Lunar New Year ---------------- */
  {
    id: 'lny-blossom', label: 'Plum blossom branch',
    svg: svg(`<path d="M18 178 C48 150 52 116 78 92 C98 74 124 66 150 56" fill="none" stroke="#5a4132" stroke-width="7" stroke-linecap="round"/><path d="M78 92 C86 74 84 56 76 40 M112 74 C122 62 130 50 132 34 M150 56 C158 46 166 42 178 40" fill="none" stroke="#5a4132" stroke-width="5" stroke-linecap="round"/>${[[78, 36], [132, 30], [60, 66], [104, 82], [176, 44], [46, 106]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-12" rx="9" ry="12" fill="#e8b6c4" transform="rotate(${r})"/>`).join('')}<circle cx="0" cy="0" r="5" fill="#b04a68"/></g>`).join('')}<circle cx="150" cy="56" r="5" fill="#b04a68"/><circle cx="96" cy="66" r="4" fill="#e8b6c4"/>`),
  },
  {
    id: 'lny-envelope', label: 'Red envelope with coin',
    svg: svg(`<rect x="34" y="46" width="132" height="112" rx="8" fill="#c22f36"/><path d="M34 58 100 102 166 58v-4a8 8 0 0 0-8-8H42a8 8 0 0 0-8 8z" fill="#a3232c"/><path d="M100 102 34 54v96a8 8 0 0 0 8 8h116a8 8 0 0 0 8-8V54z" fill="#c22f36"/><circle cx="100" cy="112" r="26" fill="#e8b454"/><circle cx="100" cy="112" r="19" fill="#c22f36"/><rect x="95" y="103" width="10" height="18" rx="2" fill="#e8b454"/><path d="M88 108h24M88 116h24" stroke="#e8b454" stroke-width="3" stroke-linecap="round"/><path d="M34 150h132" stroke="#e8b454" stroke-width="3" opacity=".5"/>`),
  },
  {
    id: 'cny-firecracker', label: 'Lunar firecrackers',
    svg: svg(`<path d="M100 16v26" stroke="#c9a24a" stroke-width="5" stroke-linecap="round"/><path d="M100 42 C78 42 66 56 62 78 M100 42 C122 42 134 56 138 78" fill="none" stroke="#c9a24a" stroke-width="5" stroke-linecap="round"/><g><rect x="46" y="72" width="34" height="86" rx="8" fill="#c22f36"/><rect x="46" y="86" width="34" height="12" fill="#e8b454"/><rect x="46" y="118" width="34" height="12" fill="#e8b454"/><path d="M63 56v16" stroke="#c9a24a" stroke-width="4"/><path d="m63 40 5 9 10 2-7 8 1 10-9-5-9 5 1-10-7-8 10-2z" fill="#f0b429"/></g><g><rect x="120" y="72" width="34" height="86" rx="8" fill="#c22f36"/><rect x="120" y="86" width="34" height="12" fill="#e8b454"/><rect x="120" y="118" width="34" height="12" fill="#e8b454"/><path d="M137 56v16" stroke="#c9a24a" stroke-width="4"/><path d="m137 40 5 9 10 2-7 8 1 10-9-5-9 5 1-10-7-8 10-2z" fill="#f0b429"/></g><circle cx="100" cy="150" r="6" fill="#e8b454"/><path d="M60 168h80" stroke="#c22f36" stroke-width="6" stroke-linecap="round"/>`),
  },
  /* ---------------- Hanukkah / Kwanzaa ---------------- */
  {
    id: 'hanukkah-menorah', label: 'Hanukkah menorah',
    svg: svg(`<path d="M40 158h120" stroke="#c9a24a" stroke-width="8" stroke-linecap="round"/><path d="M100 158V92" stroke="#c9a24a" stroke-width="8" stroke-linecap="round"/><path d="M56 118 C56 96 64 88 74 84 M144 118 C144 96 136 88 126 84 M78 112 C78 96 84 90 92 86 M122 112 C122 96 116 90 108 86" fill="none" stroke="#c9a24a" stroke-width="5" stroke-linecap="round"/><path d="M100 88V64" stroke="#c9a24a" stroke-width="6" stroke-linecap="round"/>${[[56, 84], [78, 86], [100, 64], [122, 86], [144, 84], [74, 100], [126, 100]].map(([x, y]) => `<path d="M${x} ${y - 4}q-9 10 0 18 9-8 0-18z" fill="#e8a33c"/>`).join('')}<path d="M62 158v14h76v-14" fill="none" stroke="#c9a24a" stroke-width="7" stroke-linecap="round"/>`),
  },
  {
    id: 'kwanzaa-kinara', label: 'Kwanzaa kinara',
    svg: svg(`<path d="M38 152h124l-10 20H48z" fill="#5b3a29"/><path d="M46 152V120h108v32" fill="#7a5138"/>${[[56, '#b23a2f'], [76, '#b23a2f'], [96, '#b23a2f'], [116, '#2f6b4f'], [136, '#2f6b4f']].map(([x, c]) => `<rect x="${x}" y="86" width="12" height="34" rx="3" fill="${c as string}"/>`).join('')}<rect x="86" y="76" width="12" height="44" rx="3" fill="#221a16"/>${[[62, 86], [82, 86], [102, 76], [122, 86], [142, 86]].map(([x, y]) => `<path d="M${x} ${y - 6}q-8 9 0 16 8-7 0-16z" fill="#f0a93c"/>`).join('')}<circle cx="100" cy="164" r="6" fill="#e8b454"/><rect x="38" y="188" width="124" height="6" rx="3" fill="#5b3a29"/>`),
  },
  /* ---------------- Day of the Dead / Thanksgiving / Harvest ---------------- */
  {
    id: 'dayofthedead-skull', label: 'Day of the Dead sugar skull',
    svg: svg(`<path d="M100 26c-34 0-58 24-58 56 0 20 9 32 16 40 5 6 6 12 6 20v10c0 8 6 14 14 14h44c8 0 14-6 14-14v-10c0-8 1-14 6-20 7-8 16-20 16-40 0-32-24-56-58-56z" fill="#f6ecdd"/><circle cx="74" cy="86" r="17" fill="#c2452c"/><circle cx="74" cy="86" r="7" fill="#f6ecdd"/><circle cx="126" cy="86" r="17" fill="#c2452c"/><circle cx="126" cy="86" r="7" fill="#f6ecdd"/><path d="m100 100-9 14h18z" fill="#8c2f4a"/><path d="M76 134q24-10 48 0" fill="none" stroke="#8c2f4a" stroke-width="5" stroke-linecap="round"/><path d="M80 134v14M92 130v18M108 130v18M120 134v14" stroke="#8c2f4a" stroke-width="4" stroke-linecap="round"/><path d="M56 62q10-10 22-6M144 62q-10-10-22-6" fill="none" stroke="#e0a13c" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="50" r="7" fill="#e0a13c"/>${[0, 90, 180, 270].map((r) => `<ellipse cx="100" cy="30" rx="7" ry="12" fill="#c2452c" transform="rotate(${r} 100 44)"/>`).join('')}`),
  },
  {
    id: 'thanksgiving-cornucopia', label: 'Cornucopia harvest basket',
    svg: svg(`<path d="M28 120 C28 84 56 62 92 62 L92 112 C68 112 54 126 54 148 C40 142 28 134 28 120z" fill="#b07a3c"/><path d="M92 62 150 62c22 0 34 16 34 36s-14 36-36 36H92z" fill="#c9924a"/><circle cx="72" cy="92" r="20" fill="#b23a2f"/><circle cx="72" cy="92" r="10" fill="#8c2f20"/><path d="M132 74c14-10 30-8 38 4-12 12-28 12-38-4z" fill="#5c8a3c"/><circle cx="120" cy="70" r="14" fill="#e0913c"/><circle cx="150" cy="100" r="12" fill="#8c2f4a"/><path d="M40 112 C56 122 60 138 56 156" fill="none" stroke="#8a5a28" stroke-width="6" stroke-linecap="round"/>`),
  },
  {
    id: 'thanksgiving-turkey', label: 'Thanksgiving turkey',
    svg: svg(`${[-58, -29, 0, 29, 58].map((r) => `<ellipse cx="100" cy="58" rx="18" ry="34" fill="#c98a3c" transform="rotate(${r} 100 108)"/>`).join('')}${[-44, -15, 15, 44].map((r) => `<ellipse cx="100" cy="66" rx="12" ry="24" fill="#a8522c" transform="rotate(${r} 100 108)"/>`).join('')}<ellipse cx="100" cy="132" rx="38" ry="34" fill="#8a5a28"/><circle cx="100" cy="96" r="24" fill="#c9924a"/><path d="M100 108l-8 12h16z" fill="#e0913c"/><circle cx="92" cy="92" r="4" fill="#2b2318"/><circle cx="108" cy="92" r="4" fill="#2b2318"/><path d="M62 156h76" stroke="#8a5a28" stroke-width="6" stroke-linecap="round"/>`),
  },
  /* ---------------- Holi / Easter / Spring ---------------- */
  {
    id: 'holi-splash', label: 'Holi colour splash',
    svg: svg(`<circle cx="100" cy="100" r="30" fill="#e0447a"/>${[[0, '#f0a93c'], [60, '#4a8fd4'], [120, '#6bbf59'], [180, '#c2452c'], [240, '#8c5ac2'], [300, '#f2c14e']].map(([r, c], i) => `<g transform="rotate(${r as number} 100 100)"><ellipse cx="100" cy="46" rx="${16 + (i % 3) * 6}" ry="${10 + (i % 2) * 6}" fill="${c as string}" opacity=".92"/><circle cx="100" cy="26" r="${5 + (i % 3) * 3}" fill="${c as string}"/></g>`).join('')}<circle cx="150" cy="62" r="8" fill="#4a8fd4"/><circle cx="52" cy="140" r="9" fill="#6bbf59"/><circle cx="146" cy="148" r="6" fill="#f0a93c"/><circle cx="60" cy="56" r="5" fill="#e0447a"/>`),
  },
  {
    id: 'easter-egg', label: 'Decorated Easter egg',
    svg: svg(`<path d="M100 24c-30 0-52 42-52 78 0 32 23 58 52 58s52-26 52-58c0-36-22-78-52-78z" fill="#f6e7d4"/><path d="M55 74h90" stroke="#6bbf59" stroke-width="9"/><path d="M52 96h96" stroke="#e0447a" stroke-width="9"/><path d="M56 120c10-12 24 12 34 0s24 12 34 0 16 8 20 4" fill="none" stroke="#4a8fd4" stroke-width="8" stroke-linecap="round"/><circle cx="76" cy="60" r="6" fill="#f0a93c"/><circle cx="112" cy="56" r="6" fill="#e0447a"/><circle cx="134" cy="66" r="5" fill="#6bbf59"/><circle cx="66" cy="140" r="5" fill="#f0a93c"/><circle cx="128" cy="146" r="6" fill="#4a8fd4"/>`),
  },
  {
    id: 'easter-bunny', label: 'Easter bunny',
    svg: svg(`<ellipse cx="82" cy="48" rx="14" ry="34" fill="#f0e2d2" transform="rotate(-10 82 48)"/><ellipse cx="118" cy="48" rx="14" ry="34" fill="#f0e2d2" transform="rotate(10 118 48)"/><ellipse cx="82" cy="52" rx="7" ry="22" fill="#e8b6c4" transform="rotate(-10 82 52)"/><ellipse cx="118" cy="52" rx="7" ry="22" fill="#e8b6c4" transform="rotate(10 118 52)"/><path d="M100 84c-32 0-52 20-52 44s20 38 52 38 52-14 52-38-20-44-52-44z" fill="#f6ecdd"/><circle cx="82" cy="120" r="6" fill="#2b2318"/><circle cx="118" cy="120" r="6" fill="#2b2318"/><path d="m100 134-8 8h16z" fill="#e8b6c4"/><path d="M64 138h-24M64 148h-24M136 138h24M136 148h24" stroke="#c9b6a2" stroke-width="3" stroke-linecap="round"/><path d="M88 156q12 10 24 0" fill="none" stroke="#b06a72" stroke-width="4" stroke-linecap="round"/>`),
  },
  {
    id: 'mothers-bouquet', label: "Mother's Day bouquet",
    svg: svg(`<path d="M72 108 100 176l28-68z" fill="#e8dcc8"/><path d="M72 108h56l-6 16H78z" fill="#c9b39a"/><path d="M100 124 86 176M100 124l14 52" stroke="#c9b39a" stroke-width="3"/><g><path d="M100 108V64" stroke="#4f7a3f" stroke-width="5"/><ellipse cx="82" cy="72" rx="16" ry="10" fill="#6bbf59" transform="rotate(-24 82 72)"/><ellipse cx="118" cy="72" rx="16" ry="10" fill="#6bbf59" transform="rotate(24 118 72)"/><path d="M100 78c-16 0-26-12-26-24 10-8 24-4 26 8 2-12 16-16 26-8 0 12-10 24-26 24z" fill="#e0447a"/><path d="M100 78c-14 0-22-10-22-20 8-6 20-2 22 6 2-8 14-12 22-6 0 10-8 20-22 20z" fill="#f287a8"/></g><g><path d="M62 96V62" stroke="#4f7a3f" stroke-width="4"/><path d="M62 70c-10 0-18-8-18-18 8-4 16 0 18 8 2-8 10-12 18-8 0 10-8 18-18 18z" fill="#e8a33c"/></g><g><path d="M138 96V62" stroke="#4f7a3f" stroke-width="4"/><path d="M138 70c-10 0-18-8-18-18 8-4 16 0 18 8 2-8 10-12 18-8 0 10-8 18-18 18z" fill="#c2452c"/></g>`),
  },
  /* ---------------- Family & milestones ---------------- */
  {
    id: 'fathers-tie', label: "Father's Day necktie",
    svg: svg(`<path d="M84 34 100 48 116 34 128 44 116 62 84 62 72 44z" fill="#e8e2d4"/><path d="M84 60h32l10 30-26 74-26-74z" fill="#2f4a6b"/><path d="M96 84h8M94 100h12M92 116h16M90 132h20" stroke="#6b8fb4" stroke-width="4" stroke-linecap="round"/><path d="M92 166l8 14 8-14z" fill="#2f4a6b"/>`),
  },
  {
    id: 'wedding-arch', label: 'Floral wedding arch',
    svg: svg(`<path d="M46 180V96c0-32 24-56 54-56s54 24 54 56v84" fill="none" stroke="#c9a24a" stroke-width="7" stroke-linecap="round"/><path d="M64 180V98c0-22 16-40 36-40s36 18 36 40v82" fill="none" stroke="#e8dcc8" stroke-width="2"/><g>${[[54, 74], [78, 48], [100, 38], [122, 48], [146, 74]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="-9" r="8" fill="${i % 2 ? '#e8b6c4' : '#f6ecdd'}"/><circle cx="9" cy="0" r="8" fill="${i % 2 ? '#f6ecdd' : '#e8b6c4'}"/><circle cx="0" cy="9" r="8" fill="${i % 2 ? '#e8b6c4' : '#f6ecdd'}"/><circle cx="-9" cy="0" r="8" fill="${i % 2 ? '#f6ecdd' : '#e8b6c4'}"/><circle cx="0" cy="0" r="5" fill="#c9a24a"/></g>`).join('')}</g><ellipse cx="46" cy="120" rx="12" ry="8" fill="#6b8f5a" transform="rotate(-30 46 120)"/><ellipse cx="154" cy="120" rx="12" ry="8" fill="#6b8f5a" transform="rotate(30 154 120)"/><ellipse cx="46" cy="150" rx="12" ry="8" fill="#6b8f5a" transform="rotate(-30 46 150)"/><ellipse cx="154" cy="150" rx="12" ry="8" fill="#6b8f5a" transform="rotate(30 154 150)"/>`),
  },
  {
    id: 'birthday-balloons', label: 'Birthday balloon bunch',
    svg: svg(`<g><ellipse cx="66" cy="58" rx="26" ry="32" fill="#e0447a"/><path d="M66 90 50 178M66 90l16 88" stroke="#b06a72" stroke-width="2.5" fill="none"/><path d="m66 90-6 10h12z" fill="#b06a72"/></g><g><ellipse cx="134" cy="70" rx="24" ry="30" fill="#4a8fd4"/><path d="M134 100 120 178M134 100l14 78" stroke="#5b7a96" stroke-width="2.5" fill="none"/><path d="m134 100-6 10h12z" fill="#5b7a96"/></g><g><ellipse cx="100" cy="42" rx="22" ry="28" fill="#f0a93c"/><path d="M100 70 88 180M100 70l12 110" stroke="#c9924a" stroke-width="2.5" fill="none"/><path d="m100 70-6 10h12z" fill="#c9924a"/></g><circle cx="52" cy="130" r="6" fill="#6bbf59"/><circle cx="150" cy="136" r="5" fill="#e0447a"/><path d="m40 104 4 8 8 1-6 6 2 9-8-4-8 4 2-9-6-6 8-1z" fill="#f2c14e"/>`),
  },
  {
    id: 'babyshower-onesie', label: 'Baby shower onesie',
    svg: svg(`<path d="M74 44 88 54h24l14-10 26 20-14 26-12-8v54c0 6-4 10-10 10H80c-6 0-10-4-10-10V82l-12 8-14-26z" fill="#f6ecdd"/><path d="M100 54v82" stroke="#e8dcc8" stroke-width="3"/><circle cx="100" cy="96" r="12" fill="#e8b6c4"/><circle cx="100" cy="96" r="6" fill="#f6ecdd"/><path d="M44 40c0-8 6-14 14-14 6 0 10 4 12 8 2-4 6-8 12-8 8 0 14 6 14 14 0 12-26 30-26 30S44 52 44 40z" fill="#e8b6c4" transform="translate(0 -6) scale(.7) translate(42 10)"/><circle cx="140" cy="140" r="6" fill="#f2c14e"/><circle cx="152" cy="118" r="4" fill="#6bbf59"/><path d="m138 104 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#f2c14e"/>`),
  },
  {
    id: 'housewarming-key', label: 'Housewarming key and home',
    svg: svg(`<path d="M40 96 100 44l60 52v60H40z" fill="#f6ecdd"/><path d="M100 44 40 96h12l48-42 48 42h12z" fill="#b23a2f"/><rect x="84" y="112" width="32" height="44" rx="4" fill="#8a5a28"/><circle cx="100" cy="128" r="4" fill="#f2c14e"/><g transform="rotate(-18 140 130)"><circle cx="140" cy="130" r="16" fill="none" stroke="#c9a24a" stroke-width="8"/><path d="M154 140 178 160M170 152l8 8M164 146l8 8" stroke="#c9a24a" stroke-width="7" stroke-linecap="round"/><path d="M168 154l7 7M160 147l7 7" stroke="#c9a24a" stroke-width="6"/></g><path d="m62 70 4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#f2c14e"/>`),
  },
  {
    id: 'graduation-scroll', label: 'Diploma scroll and ribbon',
    svg: svg(`<rect x="34" y="76" width="132" height="52" rx="10" fill="#f6ecdd"/><rect x="34" y="76" width="18" height="52" rx="9" fill="#e8dcc8"/><rect x="148" y="76" width="18" height="52" rx="9" fill="#e8dcc8"/><path d="M76 96h64M76 110h48" stroke="#c9b39a" stroke-width="4" stroke-linecap="round"/><path d="M100 128v18" stroke="#b23a2f" stroke-width="6"/><circle cx="100" cy="152" r="16" fill="#b23a2f"/><circle cx="100" cy="152" r="8" fill="#f2c14e"/><path d="M84 164 74 190l16-8 10 8-4-24" fill="#b23a2f"/><path d="M116 164l10 26-16-8-10 8 4-24" fill="#b23a2f"/>`),
  },
  /* ---------------- Commercial & seasonal campaigns ---------------- */
  {
    id: 'blackfriday-tag', label: 'Black Friday sale tag',
    svg: svg(`<path d="M44 40h62l54 54-62 62-62-62z" fill="#201a1a"/><circle cx="68" cy="66" r="9" fill="#f6ecdd"/><path d="M96 92a14 14 0 1 0 0 28 14 14 0 0 0 0-28zm-4 54 44-44" fill="none" stroke="#f2c14e" stroke-width="9" stroke-linecap="round"/><path d="m152 132 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#e0447a"/>`),
  },
  {
    id: 'sale-burst', label: 'Sale starburst badge',
    svg: svg(`<path d="M100 12 118 34 146 28 148 56 176 66 162 90 178 114 152 126 150 154 122 152 100 176 78 152 50 154 48 126 22 114 38 90 24 66 52 56 54 28 82 34z" fill="#e0447a"/><circle cx="100" cy="94" r="46" fill="#f6ecdd"/><path d="M84 74a14 14 0 1 0 0 28 14 14 0 0 0 0-28zm-4 46 36-36" fill="none" stroke="#c22f36" stroke-width="10" stroke-linecap="round"/><circle cx="116" cy="118" r="14" fill="none" stroke="#c22f36" stroke-width="8"/>`),
  },
  {
    id: 'backtoschool-pack', label: 'Back to school backpack',
    svg: svg(`<path d="M66 74c0-18 14-32 34-32s34 14 34 32v10H66z" fill="none" stroke="#2f4a6b" stroke-width="7"/><path d="M56 88c0-10 8-18 18-18h52c10 0 18 8 18 18v78c0 8-6 14-14 14H70c-8 0-14-6-14-14z" fill="#2f4a6b"/><rect x="70" y="118" width="60" height="34" rx="6" fill="#4a6b8f"/><rect x="82" y="100" width="36" height="10" rx="4" fill="#f2c14e"/><path d="M88 150h24" stroke="#f6ecdd" stroke-width="4" stroke-linecap="round"/><path d="M62 96v24M138 96v24" stroke="#f6ecdd" stroke-width="4" stroke-linecap="round"/><g transform="rotate(12 152 150)"><rect x="146" y="118" width="14" height="52" rx="4" fill="#e0a13c"/><path d="M146 118h14l-7-12z" fill="#f6ecdd"/><path d="M146 128h14l-7-12z" fill="#b07a3c"/></g>`),
  },
  {
    id: 'ribbon-awareness', label: 'Awareness ribbon',
    svg: svg(`<path d="M100 24c-14 0-24 12-24 26 0 14 10 24 18 36 6 9 6 20 6 20s0-11 6-20c8-12 18-22 18-36 0-14-10-26-24-26z" fill="#e0447a"/><path d="M100 86c-10 14-24 34-24 56 0 16 10 28 24 28s24-12 24-28c0-22-14-42-24-56z" fill="#c22f36"/><path d="M100 92c-6 14-14 34-14 50 0 10 6 18 14 18s14-8 14-18c0-16-8-36-14-50z" fill="#e0447a" opacity=".55"/>`),
  },
  {
    id: 'film-festival-laurel', label: 'Film festival laurel',
    svg: svg(`<path d="M64 168C40 140 38 100 58 74" fill="none" stroke="#c9a24a" stroke-width="5" stroke-linecap="round"/><path d="M136 168c24-28 26-68 6-94" fill="none" stroke="#c9a24a" stroke-width="5" stroke-linecap="round"/>${[[56, 150, -40], [48, 128, -58], [46, 104, -74], [52, 82, -88]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="15" fill="#6b8f5a" transform="rotate(${r} ${x} ${y})"/>`).join('')}${[[144, 150, 40], [152, 128, 58], [154, 104, 74], [148, 82, 88]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="15" fill="#6b8f5a" transform="rotate(${r} ${x} ${y})"/>`).join('')}<path d="m100 78 9 20 22 2-17 15 5 22-19-11-19 11 5-22-17-15 22-2z" fill="#e0a13c"/><circle cx="100" cy="150" r="5" fill="#c9a24a"/>`),
  },
  {
    id: 'grand-opening', label: 'Grand opening ribbon cut',
    svg: svg(`<path d="M22 96h156v16H22z" fill="#c22f36"/><path d="M22 96h156v5H22z" fill="#e8b454"/><path d="M88 96c-10 14-24 22-38 26l-4-10c12-4 22-10 30-16zm24 0c10 14 24 22 38 26l4-10c-12-4-22-10-30-16z" fill="#c22f36"/><g transform="rotate(-24 74 130)"><circle cx="66" cy="142" r="11" fill="none" stroke="#8a8f99" stroke-width="6"/><circle cx="66" cy="112" r="11" fill="none" stroke="#8a8f99" stroke-width="6"/><path d="M74 136 124 96M74 118 124 118" stroke="#8a8f99" stroke-width="5" stroke-linecap="round"/></g><path d="m148 152 5 10 11 1-8 7 2 11-10-6-10 5 4-11-8-7 11-1z" fill="#e0a13c"/>`),
  },
  {
    id: 'oktoberfest-pretzel', label: 'Oktoberfest pretzel',
    svg: svg(`<path d="M100 48c-30 0-56 22-56 52 0 26 18 46 42 46 16 0 26-10 26-22 0-10-8-16-16-16-6 0-10 4-10 9" fill="none" stroke="#a8622c" stroke-width="18" stroke-linecap="round"/><path d="M100 48c30 0 56 22 56 52 0 26-18 46-42 46-16 0-26-10-26-22 0-10 8-16 16-16 6 0 10 4 10 9" fill="none" stroke="#a8622c" stroke-width="18" stroke-linecap="round"/><path d="M100 48c-34 0-58 24-58 52" fill="none" stroke="#c98a45" stroke-width="6" stroke-linecap="round" opacity=".7"/><circle cx="70" cy="84" r="3" fill="#f6ecdd"/><circle cx="84" cy="140" r="3" fill="#f6ecdd"/><circle cx="130" cy="92" r="3" fill="#f6ecdd"/><circle cx="116" cy="140" r="3" fill="#f6ecdd"/><circle cx="100" cy="106" r="3" fill="#f6ecdd"/>`),
  },
  {
    id: 'oktoberfest-mug', label: 'Oktoberfest beer stein',
    svg: svg(`<path d="M56 62h72v112a10 10 0 0 1-10 10H66a10 10 0 0 1-10-10z" fill="#e8dcc8"/><path d="M56 62h72v16H56z" fill="#c9b39a"/><path d="M128 84h18a16 16 0 0 1 0 32h-18" fill="none" stroke="#8a6a44" stroke-width="9"/><path d="M56 62c0-12 10-20 24-20 8 0 14 4 20 4s12-4 20-4c14 0 24 8 24 20z" fill="#f6f1e6"/><path d="M68 108h48v40H68z" fill="#2f6b4f" opacity=".18"/><circle cx="92" cy="128" r="12" fill="#2f6b4f" opacity=".7"/><path d="M56 152h72" stroke="#c9b39a" stroke-width="6"/>`),
  },
  {
    id: 'carnival-mask', label: 'Carnival feather mask',
    svg: svg(`<path d="M32 84c22-16 46-8 68-8s46-8 68 8c-6 30-28 52-52 52-10 0-13-8-16-8s-6 8-16 8c-24 0-46-22-52-52z" fill="#7b2f6b"/><path d="M40 88c20-12 40-6 60-6s40-6 60 6c-6 22-24 38-44 38-8 0-12-6-16-6s-8 6-16 6c-20 0-38-16-44-38z" fill="#e0a13c"/><path d="M62 96c8-6 18-6 24 0-6 10-18 12-24 0z" fill="#201a2a"/><path d="M114 96c6-6 16-6 24 0-6 12-18 10-24 0z" fill="#201a2a"/><path d="M46 78C36 58 38 38 50 24c4 18 12 28 22 34z" fill="#2f6b4f"/><path d="M154 78c10-20 8-40-4-54-4 18-12 28-22 34z" fill="#e0447a"/><path d="M60 70C48 56 46 40 52 28c8 14 14 20 22 24z" fill="#4a8fd4"/><path d="M140 70c12-14 14-30 8-42-8 14-14 20-22 24z" fill="#f0a93c"/><circle cx="100" cy="128" r="6" fill="#7b2f6b"/>`),
  },
  {
    id: 'cider-mug', label: 'Autumn cider mug',
    svg: svg(`<path d="M52 86h72v68a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14z" fill="#b23a2f"/><path d="M124 98h14a14 14 0 0 1 0 28h-14" fill="none" stroke="#b23a2f" stroke-width="8"/><ellipse cx="88" cy="86" rx="36" ry="8" fill="#e8a33c"/><g fill="none" stroke="#e8dcc8" stroke-width="4" stroke-linecap="round"><path d="M78 66c-6-8 6-12 0-20"/><path d="M94 64c-6-8 6-12 0-20"/><path d="M110 66c-6-8 6-12 0-20"/></g><g transform="rotate(18 128 70)"><rect x="122" y="42" width="9" height="44" rx="4" fill="#8a5a28"/><rect x="122" y="42" width="9" height="8" rx="4" fill="#c9924a"/></g><path d="m64 108 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#f2c14e"/>`),
  },
  {
    id: 'snow-globe', label: 'Snow globe scene',
    svg: svg(`<circle cx="100" cy="86" r="58" fill="#dceaf2"/><circle cx="100" cy="86" r="58" fill="none" stroke="#8fb0c2" stroke-width="3"/><path d="M56 118 84 76l20 26 12-16 28 32z" fill="#2f6b4f"/><path d="M64 124h72v10H64z" fill="#e8f2f7"/><path d="M84 76l10 13-10 12-9-12z" fill="#3f7f5f"/><circle cx="70" cy="58" r="3" fill="#fff"/><circle cx="128" cy="52" r="3" fill="#fff"/><circle cx="86" cy="42" r="2.5" fill="#fff"/><circle cx="146" cy="76" r="2.5" fill="#fff"/><path d="M100 144v10" stroke="#c9a24a" stroke-width="6"/><path d="M62 158h76l-8 24H70z" fill="#8a5a28"/><path d="M70 166h60" stroke="#c9924a" stroke-width="4"/>`),
  },
  {
    id: 'christmas-star', label: 'Christmas star',
    svg: svg(`<path d="M100 14 112 74 166 44 130 92 186 104 130 112 166 160 112 130 100 186 88 130 34 160 70 112 14 104 70 92 34 44 88 74z" fill="#e0a13c"/><path d="M100 46 108 88 146 66 122 100 158 108 122 116 146 150 108 128 100 166 92 128 54 150 78 116 42 108 78 100 54 66 92 88z" fill="#f6e3a8"/>`),
  },
  {
    id: 'gingerbread', label: 'Gingerbread friend',
    svg: svg(`<circle cx="100" cy="48" r="26" fill="#a8622c"/><path d="M86 70h28l28 12-6 18-22-8v18l20 40-16 8-18-34-18 34-16-8 20-40v-18l-22 8-6-18z" fill="#a8622c"/><circle cx="92" cy="44" r="3.5" fill="#f6ecdd"/><circle cx="108" cy="44" r="3.5" fill="#f6ecdd"/><path d="M92 58q8 6 16 0" fill="none" stroke="#f6ecdd" stroke-width="3.5" stroke-linecap="round"/><path d="M78 42q6-6 12-2M122 42q-6-6-12-2" fill="none" stroke="#f6ecdd" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="102" r="4" fill="#f6ecdd"/><circle cx="100" cy="120" r="4" fill="#f6ecdd"/><path d="M84 76q4 6 0 12M116 76q-4 6 0 12" fill="none" stroke="#f6ecdd" stroke-width="3"/>`),
  },
  {
    id: 'poinsettia', label: 'Poinsettia flower',
    svg: svg(`${Array.from({ length: 8 }, (_, i) => `<path d="M100 100 C84 74 82 44 100 24 118 44 116 74 100 100z" fill="#c22f36" transform="rotate(${i * 45} 100 100)"/>`).join('')}${Array.from({ length: 8 }, (_, i) => `<path d="M100 100 C90 82 88 62 100 48 112 62 110 82 100 100z" fill="#e0447a" transform="rotate(${i * 45 + 22} 100 100)"/>`).join('')}<circle cx="100" cy="100" r="14" fill="#e0a13c"/>${[0, 72, 144, 216, 288].map((r) => `<circle cx="100" cy="88" r="4" fill="#a8622c" transform="rotate(${r} 100 100)"/>`).join('')}`),
  },
  {
    id: 'valentine-letter', label: 'Valentine love letter',
    svg: svg(`<rect x="28" y="60" width="144" height="96" rx="8" fill="#f6ecdd"/><path d="M28 68 100 118 172 68" fill="none" stroke="#e0c9b8" stroke-width="5" stroke-linecap="round"/><path d="M28 148 74 106M172 148 126 106" stroke="#e0c9b8" stroke-width="5"/><path d="M100 46c-8-12-26-8-26 6 0 12 16 22 26 30 10-8 26-18 26-30 0-14-18-18-26-6z" fill="#c22f36"/><path d="M100 60c-4-6-12-4-12 3 0 6 7 11 12 15 5-4 12-9 12-15 0-7-8-9-12-3z" fill="#f287a8"/><path d="M150 34c8-10 22-8 22 2 0 8-12 16-22 22-10-6-22-14-22-22 0-10 14-12 22-2z" fill="#e8b6c4" opacity=".8" transform="scale(.7) translate(70 6)"/>`),
  },
  {
    id: 'newyear-champagne', label: 'New Year champagne toast',
    svg: svg(`<g transform="rotate(-18 76 100)"><path d="M62 42h28l-4 46c-1 10-6 16-10 16s-9-6-10-16z" fill="#e8dcc8"/><path d="M62 42h28l-2 18H64z" fill="#e0a13c"/><path d="M76 104v52M62 158h28" stroke="#e8dcc8" stroke-width="6" stroke-linecap="round"/><path d="M64 60h24" stroke="#f6f1e6" stroke-width="3"/></g><g transform="rotate(18 124 100)"><path d="M110 42h28l-4 46c-1 10-6 16-10 16s-9-6-10-16z" fill="#e8dcc8"/><path d="M110 42h28l-2 18h-24z" fill="#e0a13c"/><path d="M124 104v52M110 158h28" stroke="#e8dcc8" stroke-width="6" stroke-linecap="round"/><path d="M112 60h24" stroke="#f6f1e6" stroke-width="3"/></g><circle cx="100" cy="30" r="6" fill="#f2c14e"/><circle cx="84" cy="18" r="4" fill="#f2c14e"/><circle cx="116" cy="22" r="5" fill="#f2c14e"/><circle cx="100" cy="52" r="4" fill="#f2c14e"/><circle cx="70" cy="34" r="3" fill="#f2c14e"/><circle cx="130" cy="38" r="3" fill="#f2c14e"/><path d="m148 20 4 9 10 1-7 6 2 10-9-5-9 5 2-10-7-6 10-1z" fill="#e0447a"/>`),
  },
  {
    id: 'memorial-poppy', label: 'Remembrance poppy',
    svg: svg(`<path d="M100 96V188" stroke="#4f7a3f" stroke-width="6" stroke-linecap="round"/><path d="M100 140c-18-12-34-8-40 4 14 10 30 8 40-4zM100 156c18-12 34-8 40 4-14 10-30 8-40-4z" fill="#5c8a3c"/><g>${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="100" cy="58" rx="22" ry="26" fill="#c22f36" transform="rotate(${r} 100 82)"/>`).join('')}<circle cx="100" cy="82" r="14" fill="#201a2a"/>${[0, 60, 120, 180, 240, 300].map((r) => `<circle cx="100" cy="70" r="2.5" fill="#f6ecdd" transform="rotate(${r} 100 82)"/>`).join('')}</g>`),
  },
  {
    id: 'pride-flags', label: 'Pride flag banner',
    svg: svg(`<path d="M30 52h140v96H30z" fill="#f6ecdd"/><g><path d="M30 52h140v14H30z" fill="#c84f52"/><path d="M30 66h140v14H30z" fill="#e99a51"/><path d="M30 80h140v14H30z" fill="#e1c75d"/><path d="M30 94h140v14H30z" fill="#65a47b"/><path d="M30 108h140v14H30z" fill="#5b8fba"/><path d="M30 122h140v26H30z" fill="#826ca7"/></g><path d="M30 52h140v96H30z" fill="none" stroke="#332f38" stroke-width="6"/><path d="M30 52c30 14 110 14 140 0" fill="none" stroke="#ffffff" stroke-width="3" opacity=".3"/><circle cx="100" cy="30" r="10" fill="#e1c75d"/><path d="M100 40v12" stroke="#332f38" stroke-width="4"/><path d="M30 148h140" stroke="#332f38" stroke-width="6" stroke-linecap="round"/>`),
  },
  {
    id: 'earth-sprout', label: 'Earth Day sprout in hands',
    svg: svg(`<path d="M30 128c0 26 26 44 58 44h24c32 0 58-18 58-44-14 8-30 12-46 12H76c-16 0-32-4-46-12z" fill="#c9924a"/><path d="M42 122c14 10 30 16 48 16h20c18 0 34-6 48-16-8-10-22-16-38-16H80c-16 0-30 6-38 16z" fill="#e8b98a"/><path d="M100 122V70" stroke="#4f7a3f" stroke-width="7" stroke-linecap="round"/><path d="M100 96C84 92 70 78 68 58c20 0 32 12 32 32z" fill="#6bbf59"/><path d="M100 84c16-4 30-18 32-38-20 0-32 12-32 32z" fill="#4f8f3f"/><circle cx="64" cy="42" r="4" fill="#f2c14e"/><circle cx="146" cy="52" r="3" fill="#f2c14e"/><path d="m134 26 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#c9924a"/>`),
  },
  {
    id: 'canada-maple-crest', label: 'Maple leaf crest',
    svg: svg(`<path d="M100 24c34 0 62 24 62 56v20c0 34-28 60-62 76-34-16-62-42-62-76V80c0-32 28-56 62-56z" fill="#b23a2f"/><path d="m100 54 10 22 9-6-2 20 18-9-6 15 15 4-27 22 4 10-17-3 1 32h-10l1-32-17 3 4-10-27-22 15-4-6-15 18 9-2-20 9 6z" fill="#f6ecdd"/>`),
  },
  {
    id: 'summer-sun-badge', label: 'Summer sale sun badge',
    svg: svg(`<circle cx="100" cy="100" r="46" fill="#f2c14e"/>${Array.from({ length: 12 }, (_, i) => `<path d="M100 12 108 42H92z" fill="#e0932c" transform="rotate(${i * 30} 100 100)"/>`).join('')}<circle cx="100" cy="100" r="32" fill="#f6ecdd"/><path d="M88 88a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm-3 40 30-30" fill="none" stroke="#e0447a" stroke-width="7" stroke-linecap="round"/><circle cx="116" cy="114" r="11" fill="none" stroke="#e0447a" stroke-width="6"/>`),
  },
  {
    id: 'chinese-knot', label: 'Decorative prosperity knot',
    svg: svg(`<path d="M100 20v28M100 152v28" stroke="#c9a24a" stroke-width="6" stroke-linecap="round"/><path d="M100 48c-26 0-46 20-46 46s20 46 46 46 46-20 46-46-20-46-46-46z" fill="none" stroke="#c22f36" stroke-width="12"/><path d="M100 62c-18 0-32 14-32 32s14 32 32 32 32-14 32-32-14-32-32-32z" fill="none" stroke="#e0447a" stroke-width="7"/><path d="M78 88h44M78 104h44M88 78v36M112 78v36" stroke="#e8b454" stroke-width="4"/><circle cx="100" cy="94" r="5" fill="#e8b454"/><path d="m94 158 6 18 6-18z" fill="#c22f36"/>`),
  },
  {
    id: 'winter-mittens', label: 'Winter mittens and snow',
    svg: svg(`<path d="M58 76c0-10 8-18 18-18 8 0 14 6 16 14V54c0-8 6-14 14-14s14 6 14 14v34l10-6c8-4 18 0 20 10 2 8-2 14-10 18l-34 20v26c0 8-6 14-14 14H74c-8 0-14-6-14-14z" fill="#2f4a6b"/><path d="M60 138h80v22c0 8-6 14-14 14H74c-8 0-14-6-14-14z" fill="#e8dcc8"/><path d="M84 100q8 6 16 0" fill="none" stroke="#e8dcc8" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="46" r="4" fill="#8fb0c2"/><circle cx="166" cy="58" r="5" fill="#8fb0c2"/><circle cx="150" cy="30" r="3" fill="#8fb0c2"/><path d="M28 96c0-6 5-11 11-11s11 5 11 11-11 19-11 19-11-13-11-19z" fill="#dceaf2"/>`),
  },
];

export interface ExpandedTemplate {
  id: string; title: string; subtitle: string; cta: string; event: string;
  kind: 'Poster' | 'Flyer' | 'Social' | 'Invitation' | 'Banner' | 'Card' | 'Story' | 'Menu' | 'Ticket';
  motif: string; background: string; ink: string; accent: string;
  layout: 'arch' | 'split' | 'frame' | 'editorial' | 'badge' | 'story' | 'pattern';
}

/**
 * Curated event templates. Each one gets a dedicated palette and copy so the
 * collection reads as a designed set rather than recoloured duplicates.
 */
export const EXPANDED_TEMPLATES: ExpandedTemplate[] = [
  { id: 'eid-gathering', title: 'Eid Mubarak', subtitle: 'An evening of sweets, lanterns and family', cta: 'ADD CELEBRATION DETAILS', event: 'EID CELEBRATION', kind: 'Invitation', motif: 'eid-lantern', background: '#0e3b3a', ink: '#f4ebd8', accent: '#d8b45c', layout: 'frame' },
  { id: 'ramadan-iftar', title: 'Iftar Under the Arches', subtitle: 'Breaking bread together at sunset', cta: 'RESERVE YOUR SEAT', event: 'RAMADAN IFTAR', kind: 'Poster', motif: 'eid-moon', background: '#101826', ink: '#f3ead8', accent: '#c9a24a', layout: 'arch' },
  { id: 'holi-colour-festival', title: 'Throw Colour, Share Joy', subtitle: 'Music, powder and street food from noon', cta: 'GET FESTIVAL PASSES', event: 'HOLI FESTIVAL', kind: 'Poster', motif: 'holi-splash', background: '#fff6ec', ink: '#33203a', accent: '#e0347b', layout: 'frame' },
  { id: 'easter-egg-hunt', title: 'The Great Egg Hunt', subtitle: 'Two hundred eggs hidden across the orchard', cta: 'BOOK A HUNT TIME', event: 'EASTER WEEKEND', kind: 'Flyer', motif: 'easter-egg', background: '#f3f8ee', ink: '#24331f', accent: '#5d9b26', layout: 'split' },
  { id: 'mothers-day-brunch', title: 'Brunch For Her', subtitle: 'Three courses, fresh flowers, endless coffee', cta: 'RESERVE A TABLE', event: "MOTHER'S DAY", kind: 'Invitation', motif: 'mothers-bouquet', background: '#fdf1f1', ink: '#3b2228', accent: '#c25a78', layout: 'arch' },
  { id: 'fathers-day-workshop', title: 'Build It With Dad', subtitle: 'A morning in the workshop, tools provided', cta: 'SAVE YOUR PLACE', event: "FATHER'S DAY", kind: 'Flyer', motif: 'fathers-tie', background: '#f2f5f8', ink: '#1e3145', accent: '#2f5d8a', layout: 'frame' },
  { id: 'thanksgiving-table', title: 'The Long Table', subtitle: 'Roast, root vegetables and orchard cider', cta: 'ADD DINNER DETAILS', event: 'THANKSGIVING', kind: 'Menu', motif: 'thanksgiving-cornucopia', background: '#fbf3e6', ink: '#33240f', accent: '#a7631b', layout: 'split' },
  { id: 'thanksgiving-turkey-social', title: 'Grateful Together', subtitle: 'Potluck supper and live acoustic set', cta: 'BRING A DISH', event: 'THANKSGIVING SOCIAL', kind: 'Social', motif: 'thanksgiving-turkey', background: '#fdf4e3', ink: '#3a2713', accent: '#b23a2f', layout: 'frame' },
  { id: 'dia-de-muertos', title: 'Noche de los Muertos', subtitle: 'Procession, altars and marigold light', cta: 'ADD PROCESSION DETAILS', event: 'DAY OF THE DEAD', kind: 'Poster', motif: 'dayofthedead-skull', background: '#1a1424', ink: '#f6efe3', accent: '#e0a13c', layout: 'arch' },
  { id: 'hanukkah-lights', title: 'Eight Nights of Light', subtitle: 'Latkes, songs and candle lighting at six', cta: 'ADD YOUR DETAILS', event: 'HANUKKAH', kind: 'Invitation', motif: 'hanukkah-menorah', background: '#fbf7ee', ink: '#26221a', accent: '#2e5c8a', layout: 'frame' },
  { id: 'kwanzaa-gathering', title: 'Kwanzaa Gathering', subtitle: 'Seven principles, one shared table', cta: 'ADD CELEBRATION DETAILS', event: 'KWANZAA', kind: 'Poster', motif: 'kwanzaa-kinara', background: '#1c1512', ink: '#f3e9dc', accent: '#c9a24a', layout: 'arch' },
  { id: 'lunar-blossom-fair', title: 'Blossom & Lantern Fair', subtitle: 'Spring market, tea stalls and blossom walks', cta: 'ADD MARKET DETAILS', event: 'LUNAR NEW YEAR', kind: 'Flyer', motif: 'lny-blossom', background: '#fbf1f1', ink: '#3a222b', accent: '#b04a68', layout: 'frame' },
  { id: 'red-envelope-sale', title: 'Lucky Red Savings', subtitle: 'Twenty percent off, envelopes at the door', cta: 'SHOP THE OFFER', event: 'LUNAR NEW YEAR SALE', kind: 'Poster', motif: 'lny-envelope', background: '#fbf0ea', ink: '#3a1717', accent: '#c22f36', layout: 'badge' },
  { id: 'firecracker-festival', title: 'Firecracker Night', subtitle: 'Street food, drums and a midnight display', cta: 'GET TICKETS', event: 'SPRING FESTIVAL', kind: 'Poster', motif: 'cny-firecracker', background: '#1e1216', ink: '#fbeedc', accent: '#e0a13c', layout: 'frame' },
  { id: 'oktoberfest-weekend', title: 'Steins & Song', subtitle: 'Two days, four brews and a brass band', cta: 'BOOK A TABLE', event: 'OKTOBERFEST', kind: 'Flyer', motif: 'oktoberfest-mug', background: '#f6f1e3', ink: '#2b2416', accent: '#2f6b4f', layout: 'split' },
  { id: 'oktoberfest-pretzel', title: 'Fresh From The Oven', subtitle: 'Hand-twisted pretzels and mustard flights', cta: 'SEE THE MENU', event: 'BAKERY WEEKEND', kind: 'Menu', motif: 'oktoberfest-pretzel', background: '#fbefdf', ink: '#33240f', accent: '#a8622c', layout: 'arch' },
  { id: 'carnival-mask', title: 'Midnight Carnival', subtitle: 'Masks, brass and a processional parade', cta: 'GET CARNIVAL PASSES', event: 'CARNIVAL NIGHT', kind: 'Poster', motif: 'carnival-mask', background: '#1b1024', ink: '#f7eef7', accent: '#e0a13c', layout: 'frame' },
  { id: 'black-friday', title: 'Doors Open At Six', subtitle: 'Limited stock, real discounts, one morning only', cta: 'SHOP THE SALE', event: 'BLACK FRIDAY', kind: 'Poster', motif: 'blackfriday-tag', background: '#171417', ink: '#f6efe6', accent: '#e0447a', layout: 'badge' },
  { id: 'back-to-school', title: 'Ready For Day One', subtitle: 'Packs, pencils and everything on the list', cta: 'SEE THE CHECKLIST', event: 'BACK TO SCHOOL', kind: 'Flyer', motif: 'backtoschool-pack', background: '#fff8e9', ink: '#2c2a20', accent: '#2f4a6b', layout: 'split' },
  { id: 'awareness-gala', title: 'A Gala For Change', subtitle: 'Dinner, auction and stories that matter', cta: 'RESERVE A SEAT', event: 'CHARITY GALA', kind: 'Invitation', motif: 'ribbon-awareness', background: '#fdf2f4', ink: '#3a1f28', accent: '#c2335c', layout: 'frame' },
  { id: 'film-festival', title: 'Official Selection', subtitle: 'Twelve films, four nights, one screen', cta: 'VIEW THE PROGRAMME', event: 'FILM FESTIVAL', kind: 'Poster', motif: 'film-festival-laurel', background: '#0f1a21', ink: '#f3eedc', accent: '#c9a24a', layout: 'frame' },
  { id: 'grand-opening', title: 'Now Open', subtitle: 'Ribbon cut at ten, tastings all day', cta: 'ADD STORE DETAILS', event: 'GRAND OPENING', kind: 'Flyer', motif: 'grand-opening', background: '#fff6f0', ink: '#3a1a14', accent: '#c22f36', layout: 'badge' },
  { id: 'housewarming', title: 'Come See The Place', subtitle: 'Drinks, records and a half-finished kitchen', cta: 'RSVP BY FRIDAY', event: 'HOUSEWARMING', kind: 'Invitation', motif: 'housewarming-key', background: '#f6f1e7', ink: '#2e2418', accent: '#b23a2f', layout: 'frame' },
  { id: 'baby-shower', title: 'A Little One Is Coming', subtitle: 'Join us for cake and very small socks', cta: 'RSVP TO THE SHOWER', event: 'BABY SHOWER', kind: 'Invitation', motif: 'babyshower-onesie', background: '#fff7f4', ink: '#3a2a28', accent: '#d9738f', layout: 'arch' },
  { id: 'wedding-arch', title: 'Under The Arch', subtitle: 'Ceremony at four, dinner and dancing after', cta: 'ADD WEDDING DETAILS', event: 'WEDDING', kind: 'Invitation', motif: 'wedding-arch', background: '#fbf6f0', ink: '#35291f', accent: '#b98a4a', layout: 'arch' },
  { id: 'birthday-balloons', title: 'Birthday, Big Time', subtitle: 'Cake at seven, dancing until late', cta: 'RSVP TO THE PARTY', event: 'BIRTHDAY PARTY', kind: 'Invitation', motif: 'birthday-balloons', background: '#fff6f2', ink: '#33202a', accent: '#e0447a', layout: 'frame' },
  { id: 'cider-social', title: 'Cider & Cinnamon', subtitle: 'Mulled cider, orchard walks and warm bread', cta: 'ADD EVENT DETAILS', event: 'AUTUMN SOCIAL', kind: 'Flyer', motif: 'cider-mug', background: '#fbefe2', ink: '#33240f', accent: '#b23a2f', layout: 'split' },
  { id: 'christmas-star', title: 'Carols Under The Star', subtitle: 'Choir, candles and a short walk home', cta: 'ADD SERVICE DETAILS', event: 'CHRISTMAS CONCERT', kind: 'Poster', motif: 'christmas-star', background: '#10221e', ink: '#f6eedc', accent: '#e0b45c', layout: 'arch' },
  { id: 'gingerbread-workshop', title: 'Gingerbread Workshop', subtitle: 'Build, ice and take home a whole village', cta: 'BOOK A SLOT', event: 'CHRISTMAS WORKSHOP', kind: 'Flyer', motif: 'gingerbread', background: '#f8eedd', ink: '#3a2a18', accent: '#a8622c', layout: 'split' },
  { id: 'poinsettia-luncheon', title: 'Poinsettia Luncheon', subtitle: 'A long lunch to close the year', cta: 'RESERVE YOUR PLACE', event: 'HOLIDAY LUNCHEON', kind: 'Invitation', motif: 'poinsettia', background: '#fdf3f0', ink: '#331f1c', accent: '#c22f36', layout: 'frame' },
  { id: 'snow-globe-market', title: 'The Snow Globe Market', subtitle: 'Makers, mulled wine and a brass quartet', cta: 'ADD MARKET DETAILS', event: 'WINTER MARKET', kind: 'Poster', motif: 'snow-globe', background: '#eff6fa', ink: '#1b2e3a', accent: '#2f6b4f', layout: 'arch' },
  { id: 'winter-mittens', title: 'Warm Hands, Warm Hearts', subtitle: 'Donate coats and mittens at the door', cta: 'DONATE TODAY', event: 'WINTER DRIVE', kind: 'Social', motif: 'winter-mittens', background: '#f3f7fa', ink: '#1e3145', accent: '#2f4a6b', layout: 'story' },
  { id: 'valentine-letter', title: 'A Letter For You', subtitle: 'Dinner, flowers and something handwritten', cta: 'BOOK A TABLE', event: "VALENTINE'S DAY", kind: 'Invitation', motif: 'valentine-letter', background: '#fdf1f1', ink: '#3b1f26', accent: '#c22f36', layout: 'arch' },
  { id: 'summer-sale', title: 'Midsummer Markdown', subtitle: 'Up to forty percent off the whole floor', cta: 'SHOP THE SALE', event: 'SUMMER SALE', kind: 'Poster', motif: 'summer-sun-badge', background: '#fff6e0', ink: '#3a2a10', accent: '#e0932c', layout: 'badge' },
  { id: 'memorial-poppy', title: 'Walk With Remembrance', subtitle: 'A quiet five kilometre walk at sunrise', cta: 'REGISTER TO WALK', event: 'REMEMBRANCE WALK', kind: 'Flyer', motif: 'memorial-poppy', background: '#f4f6f3', ink: '#22281f', accent: '#b23a2f', layout: 'frame' },
  { id: 'graduation-scroll', title: 'A Bright Next Chapter', subtitle: 'Celebrate the work, the people and what comes next', cta: 'ADD DATE & LOCATION', event: 'GRADUATION OPEN HOUSE', kind: 'Poster', motif: 'graduation-scroll', background: '#132521', ink: '#f3ebdd', accent: '#d6ae63', layout: 'arch' },
  { id: 'newyear-toast', title: 'One Minute To Midnight', subtitle: 'Dinner from eight, countdown on the terrace', cta: 'BOOK NEW YEAR', event: 'NEW YEAR CELEBRATION', kind: 'Poster', motif: 'newyear-champagne', background: '#111018', ink: '#f6efe0', accent: '#e0b45c', layout: 'frame' },
  { id: 'canada-day', title: 'True North Celebration', subtitle: 'Pancakes, canoes and evening fireworks', cta: 'ADD EVENT DETAILS', event: 'CANADA DAY', kind: 'Flyer', motif: 'canada-maple-crest', background: '#fcf7f0', ink: '#2b1f1c', accent: '#b23a2f', layout: 'arch' },
  { id: 'rangoli-night', title: 'Rangoli Nights', subtitle: 'Colour, clay lamps and a shared feast', cta: 'RSVP FOR DIWALI', event: 'DIWALI CELEBRATION', kind: 'Poster', motif: 'diwali-rangoli', background: '#231430', ink: '#f7ecdc', accent: '#e08a3c', layout: 'arch' },
  { id: 'marigold-market', title: 'The Marigold Market', subtitle: 'Flowers, sweets and handmade lanterns', cta: 'ADD MARKET DETAILS', event: 'FESTIVAL MARKET', kind: 'Flyer', motif: 'diwali-marigold', background: '#fff3e2', ink: '#3a2410', accent: '#c7631f', layout: 'frame' },
  { id: 'pride-flag-march', title: 'March With Us', subtitle: 'Meet at the square, bring your flags', cta: 'JOIN THE MARCH', event: 'PRIDE MARCH', kind: 'Poster', motif: 'pride-flags', background: '#f6f1ea', ink: '#2c2733', accent: '#8069a4', layout: 'frame' },
  { id: 'earth-sprout', title: 'Plant Something Today', subtitle: 'Seedlings, soil and a short workshop', cta: 'JOIN THE WORKSHOP', event: 'EARTH DAY', kind: 'Flyer', motif: 'earth-sprout', background: '#f2f8ee', ink: '#1e321b', accent: '#4f8f3f', layout: 'split' },
  { id: 'prosperity-knot', title: 'Good Fortune Fair', subtitle: 'Red knots, teas and lucky envelopes', cta: 'ADD FAIR DETAILS', event: 'PROSPERITY FAIR', kind: 'Flyer', motif: 'chinese-knot', background: '#fbf1e6', ink: '#3a1a14', accent: '#c22f36', layout: 'arch' },
];
