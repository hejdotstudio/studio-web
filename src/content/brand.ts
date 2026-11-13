// Brand assets in /public/brand. Files are picked by their actual fill colour:
// "cobalt" is for cream backgrounds, "cream" is for cobalt backgrounds.

const asset = (file: string) => `/brand/${encodeURIComponent(file)}`;

export const brand = {
  wordmark: {
    cobalt: asset("wordmark - asset.svg"),
    cream: asset("wordmark - negative - asset.svg"),
    width: 103.36,
    height: 20.62,
  },
  symbol: {
    cobalt: asset("symbol - negative - asset.svg"),
    cream: asset("symbol - asset.svg"),
    width: 100,
    height: 62.5,
  },
};
