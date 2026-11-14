// Brand assets in /public/brand. Files are picked by their actual fill colour:
// "cobalt" is for paper backgrounds, "paper" is for cobalt backgrounds.

const asset = (file: string) => `/brand/${encodeURIComponent(file)}`;

export const brand = {
  // The pixel wordmark: 50 × 9 pixels, so it's crisp at whole multiples of 50px wide.
  wordmark: {
    cobalt: asset("wordmark - pixelated - asset.svg"),
    paper: asset("wordmark - pixelated - negative - asset.svg"),
    width: 105,
    height: 18.9,
  },
  // The pixel symbol: 24 × 15 pixels. (In this set "asset" is the paper one.)
  symbol: {
    cobalt: asset("symbol - pixelated - negative - asset.svg"),
    paper: asset("symbol - pixelated - asset.svg"),
    width: 100,
    height: 62.5,
  },
};
