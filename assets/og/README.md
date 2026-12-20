Fonts for the Open Graph image (`src/app/[lang]/opengraph-image.tsx`). The image renderer
can't use the site's variable web font, so this is a static TrueType instance of Mona Sans
(SIL Open Font License) at weight 500 and its widest setting (wdth 125), with Czech
characters included.

To make it again, ask Google Fonts for the CSS with a plain (non-browser) user agent, which
answers with a static .ttf link:

    curl -s -A "curl/8" "https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@125,500"
