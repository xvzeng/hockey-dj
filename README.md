# Hockey DJ 1.0 🏒

A shareable, mobile-friendly 10 × 3 team music dashboard. No backend, accounts, or uploaded music files.

## Deploy with GitHub Pages (free)
1. Sign in to GitHub and create a **public** repository, e.g. `hockey-dj`.
2. Choose **Add file → Upload files**, upload **index.html** and **config.js** from this folder (not the ZIP itself), then commit.
3. Go to **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, branch **main**, folder **/(root)**, and Save.
4. GitHub will show a live URL similar to `https://YOUR-USERNAME.github.io/hockey-dj/`. Share this URL with parents. It may take a few minutes to appear.

## Add or change music
Open **config.js** in GitHub → pencil icon (Edit) → change `label`, `type`, and `url` → **Commit changes**. Parents refresh the same website URL. The first entry is the big GOAL button. Types: `youtube`, `spotify`, `website`. You can leave unused entries blank.

Examples:
```js
{ label: '🚨 GOAL', type: 'youtube', url: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID' },
{ label: '🎵 Warm Up', type: 'spotify', url: 'https://open.spotify.com/playlist/YOUR_PLAYLIST_ID' },
{ label: '🏒 Team', type: 'website', url: 'https://YOUR-TEAM-WEBSITE.example' },
```

## Important playback limitations
- **YouTube**: embedded videos remain visible; iPhone Safari may require tapping the play icon in the embedded player, even after tapping a dashboard button. Network loading can delay GOAL. Videos may disallow embedding.
- **Spotify**: Spotify embeds may offer previews or require playback within the Spotify app. This page does not control the Spotify app or automatically pause/resume it. Premium does not remove these restrictions.
- **Team website**: only works inside this page if the website permits iframe embedding, and the user may need to click its original controls. A website URL alone cannot access its internal sound buttons.
- **STOP** removes the embedded player, which stops playback within the page; it cannot stop music playing in a separate Spotify app.
- For a truly instant goal horn, use an authorized locally hosted audio file or a suitable soundboard with cached audio; external streaming services cannot guarantee instant playback.
- Playing commercial music over arena speakers may require appropriate public-performance licenses; a personal Premium subscription is not a substitute.

## Privacy
No analytics, accounts, cookies, or backend are included. GitHub Pages serves the site publicly. Only share approved team links.
