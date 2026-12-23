# Bundled fonts

Latin-subset, normal-style variable WOFF2 files from Fontsource 5.3.1:

- `@fontsource-variable/montserrat`: weights 100–900
- `@fontsource-variable/raleway`: weights 100–900
- `@fontsource-variable/jetbrains-mono`: weights 100–800

The fonts retain their upstream SIL Open Font License 1.1 notices in the
adjacent `*-LICENSE.txt` files. They are loaded through `next/font/local` in
`app/fonts.ts`, preserving the site's CSS variables and `display: swap` without
fetching Google Fonts during builds. Both layouts share these definitions.
