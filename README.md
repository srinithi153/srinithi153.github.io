# Video editor portfolio

A static React site (Vite, TypeScript, Tailwind CSS, GSAP). No backend. It publishes to GitHub Pages, and is ready for Firebase Hosting too.

## Run it

Install [Node.js](https://nodejs.org) (the LTS version) and [Git](https://git-scm.com), then in this folder:

```
npm install
npm run dev
```

Open http://localhost:5173. `npm run build` makes the production version in `dist`, and `npm run preview` serves it.

## Make it yours

| What | Where |
| --- | --- |
| Name, email, social links, WhatsApp, all written copy, services, process | `src/data/site.ts` |
| Videos | `src/data/portfolio.ts` |
| Colors and type | the `@theme` block at the top of `src/index.css` |
| Portrait | replace `public/photos/srinithi.webp` (4:5, about 880 x 1100). Remove location data from the photo first |

Jobs, brands, certificates and tools are in `src/data/site.ts` (`experience`, `brands`, `certifications`, `tools`). Client testimonials, written or on video, are in `src/data/testimonials.ts`.

Before you publish:

- [ ] Search the project for `[` placeholders in `site.ts` and replace them. The About copy is a draft written for you, so edit it until it is true and sounds like you.
- [ ] Replace every entry marked `placeholder: true` in `portfolio.ts`.
- [ ] Set `site.url` to the live address and add a 1200 x 630 image at `public/og-image.jpg`. Together they give you a preview card when the link is shared.

## Adding your videos

The site needs direct video files. Google Drive links open a preview page, and Drive limits traffic on popular files, so they can't be used as a video source. Download each file from Drive first, then:

**1. Compress it for the web.** With [ffmpeg](https://ffmpeg.org) installed:

```
ffmpeg -i raw-videos/reel.mov -vf "scale='min(1920,iw)':'min(1920,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2" -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart public/videos/reel.mp4
```

`+faststart` matters: without it, the whole file may have to download before playback starts. `raw-videos` is ignored by Git, so originals stay on your machine.

**2. Make a thumbnail** (here, from 2 seconds in):

```
ffmpeg -ss 2 -i public/videos/reel.mp4 -frames:v 1 -vf "scale=1280:-2" -quality 78 public/posters/reel.webp
```

**3. For longer videos, make a small silent preview** for hover and the hero:

```
ffmpeg -ss 2 -t 6 -i public/videos/reel.mp4 -an -vf "scale=720:-2" -c:v libx264 -crf 28 -pix_fmt yuv420p -movflags +faststart public/videos/reel-preview.mp4
```

**4. Add an entry** in `src/data/portfolio.ts`:

```ts
{
  id: 'reel',
  title: 'Title of the piece',
  category: 'Reels & Shorts',
  description: 'One line on what it is and what you did.',
  videoUrl: '/videos/reel.mp4',
  previewUrl: '/videos/reel-preview.mp4',
  thumbnailUrl: '/posters/reel.webp',
  aspectRatio: '9:16',
  featured: true,
},
```

The order of the list is the order on the page. Categories are whatever you type; the filters build themselves. The first five `featured` entries make up the hero strip; the Work section shows every reel at the same size. Videos in the `Cinematic` category get their own block below the reels. Add `silent: true` to a video with no sound, so the player hides its volume controls. `focus` sets which part stays visible when the hero crops a clip. Reels that live on Instagram go in the `instagramReels` list in the same file, each with a cover image and a view count you type in yourself (it does not update on its own).

### Where to host the files

- **Up to about 15 MB each:** keep them in `public/videos`.
- **Larger:** use Firebase Storage so they stay out of Git. Storage needs the Blaze (pay as you go) plan. Upload the file in the Firebase console, copy its download URL, and use that as `videoUrl`. Allow public reading of that folder only, under Storage > Rules:

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /portfolio/{file=**} {
      allow read;
      allow write: if false;
    }
  }
}
```

Firebase's free plan limits daily Hosting traffic, and video uses it quickly. Check the [current limits](https://firebase.google.com/pricing), and set a budget alert if you move to Blaze.

## Publish with GitHub Pages (current setup)

The site lives in the `srinithi153.github.io` repository and is served at https://srinithi153.github.io. Every push to `main` runs `.github/workflows/pages.yml`, which rebuilds and publishes it in a minute or two. Progress shows in the repository's **Actions** tab.

The repository's **Settings > Pages > Source** must be set to **GitHub Actions**.

## Deploy to Firebase (optional)

### First time, from your computer

1. Create a project in the [Firebase console](https://console.firebase.google.com) and open **Hosting > Get started**.
2. Put the project ID in `.firebaserc`, replacing `YOUR_FIREBASE_PROJECT_ID`.
3. Sign in and deploy:

```
npx firebase-tools login
npm run deploy
```

### Automatic deploys from GitHub

Two Firebase workflows are included. They stay off until you add the `FIREBASE_PROJECT_ID` variable below. `deploy.yml` publishes every push to `main`. `preview.yml` gives each pull request its own temporary link.

1. Create an empty GitHub repository and push this folder to its `main` branch:

```
git init -b main
git add .
git commit -m "Portfolio site"
git remote add origin https://github.com/YOUR_NAME/YOUR_REPO.git
git push -u origin main
```

2. In GitHub, go to **Settings > Secrets and variables > Actions > Variables** and add `FIREBASE_PROJECT_ID` with your project ID.

3. Create a deploy key. In [Google Cloud IAM > Service Accounts](https://console.cloud.google.com/iam-admin/serviceaccounts), select your Firebase project and create an account named `github-deploy` with these roles: **Firebase Hosting Admin**, **Firebase Authentication Admin**, **Cloud Run Viewer** and **API Keys Viewer**. Open it, then **Keys > Add key > JSON**.

4. In GitHub, on the **Secrets** tab of the same page, add `FIREBASE_SERVICE_ACCOUNT` and paste in the whole JSON file. Then delete the downloaded file.

5. Push a commit, or re-run the failed first workflow from the **Actions** tab.

The service account key can publish to your site, so it belongs only in GitHub Secrets. Never put it in a file in this project, a chat or an email. If it leaks, delete the key on the same Service Accounts page and create a new one.

## How it's organized

```
src/
  data/        everything you edit
  sections/    Hero, About, Work, Services, Process, Contact
  components/  player, lightbox, header, headline, video preview
  hooks/       playhead motion, in-view detection
public/        videos, posters, icon
```

- **Loading:** posters load lazily, a preview video loads only while it is hovered or under the hero playhead, and the full video loads when opened. Closing the player stops the download.
- **Player keys:** Space or K plays and pauses, M mutes, F is full screen, left and right arrows change video, Escape closes.
- **Accessibility:** visitors who prefer reduced motion get still images and no scroll effects. With data saving on, previews stay off and nothing plays until it is opened.
- **Routing:** this is a single page. The Firebase rewrite sends unknown addresses to it, but leaves missing media files as real 404s so a broken video link is easy to spot.
