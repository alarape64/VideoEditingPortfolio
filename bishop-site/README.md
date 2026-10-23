# BISHOP portfolio

A plain HTML site (no build step). Content lives in `projects.js`.

## Put it online (free, GitHub Pages)
1. On github.com click **New repository**. Name it `bishop-portfolio`, set it to **Public**, create it.
2. Click **uploading an existing file**, drag in `index.html`, `projects.js`, `favicon.svg`, and the `assets` folder, then **Commit changes**.
3. Go to **Settings > Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**.
4. After a minute or two the site appears at `https://YOUR-USERNAME.github.io/bishop-portfolio/`.

## Add a new project later
1. Open `projects.js` on github.com and click the pencil icon.
2. Copy a `{ ... }` project block, paste it under the last one (keep the comma), change the text and link.
3. Click **Commit changes**. The site updates in about a minute.
4. To add a thumbnail: **Add file > Upload files** into `assets/`, then set `thumb: "assets/your-image.jpg"`.

## Before you share it
Replace the "Thumbnail pending" boxes with real frames from your own edits, fill the `[placeholders]` in `index.html` (email, social links, bio, testimonials), and only keep claims you can back up.
