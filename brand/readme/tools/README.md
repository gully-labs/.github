# README art tools

Makes the README headers of the gully-labs repos: animated banners (`../banners`), link buttons (`../buttons`),
1280x640 social previews and the org profile. Run from a folder that holds `marks/` (copy `../marks`) and
`readmes/<repo>.md` (each repo's current README):

    npm i opentype.js@1 playwright-core lucide-static @fontsource/{inter,montserrat,rubik,outfit,plus-jakarta-sans,bricolage-grotesque,jetbrains-mono}
    node glyphs.mjs && node repos.mjs && node gen.mjs && node profile.mjs && node readme.mjs

Copy is in `repos.mjs` (true facts only, taken from each repo and gully-ops `stack/registry/products.json`); links in
`links.json`. Text is drawn as glyph paths (fonts under the SIL OFL), icons are Lucide (ISC), marks are the kit files
byte for byte (`../marks/SOURCES.md`).
