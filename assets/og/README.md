Fonts for the Open Graph image (`src/app/[lang]/opengraph-image.tsx`). The image renderer
can't use the site's web fonts, so these are static WOFF files, subset to every character
the image can show in all five languages (the hero title, its words and the booking chip).

- Instrument Serif (regular and italic), SIL Open Font License
- Archivo Expanded Black (the wordmark), SIL Open Font License
- Inter Medium (the booking chip), SIL Open Font License

If that copy changes and a character goes missing, fetch new files from Google Fonts with
`&text=` set to the characters needed.
