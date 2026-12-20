# Clips

`home.mp4` is a short, silent scroll through the live site at 1280×800 (16:10, like the
cover), for the project card and the top of the case study. `home.jpg` is its first frame,
shown until it plays and with reduced motion.

How it was made: a full-page screenshot of the live site at 1440px wide (scroll through it
first so lazy images load), then an eased crop that scrolls down it, played forwards then
backwards so the loop has no jump:

```sh
ffmpeg -loop 1 -framerate 30 -t 8 -i full.png -filter_complex \
  "[0:v]crop=1440:900:0:'if(lt(t,1),0,2250*pow(min((t-1)/7,1),2)*(3-2*min((t-1)/7,1)))',scale=1280:800:flags=lanczos,format=yuv420p,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0" \
  -an -c:v libx264 -crf 27 -preset slow -movflags +faststart home.mp4
ffmpeg -i home.mp4 -frames:v 1 -q:v 3 home.jpg
```

Change `2250` to how far down the page (in pixels) the scroll should go.
