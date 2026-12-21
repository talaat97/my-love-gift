# Sarwat Gift Website

A static HTML, CSS and JavaScript gift website.

## Personalize the recipient

Edit `js/config.js`:

```js
recipient: {
  name: "Ahmed",
  arabicName: "أحمد",
  gender: "male"
}
```

When changing the recipient, update all three values:
- `name`: name shown in English.
- `arabicName`: name shown in Arabic.
- `gender`: `male` or `female`, used for Arabic wording.

## Change photos

Edit `photos.json` and add/remove image filenames. Put the image files in `assets/photos/`.
To choose a specific hero image, set `media.heroPhoto` in `js/config.js` to a filename already listed in `photos.json`. Leave it empty to use the first photo.

## Change music

In `js/config.js`, either:
- Set `media.music.audioSrc` to a local audio file such as `assets/music/our-song.mp3`, or
- Set `media.music.youtubeVideoId` to the YouTube video ID.

The site attempts autoplay on load. Browsers may block autoplay with sound; use the visible music button to start playback after opening the page.

## Run locally

From the project directory:

```powershell
python -m http.server 5500
```

Open http://localhost:5500.

## Localization

The language button switches the whole page between English and Arabic, updates text direction (LTR/RTL), and remembers the selected language in local storage.


## Frontend structure

The website intentionally stays on static HTML, CSS and vanilla JavaScript. No framework or build step is required.

| File | Responsibility |
|---|---|
| `index.html` | Page sections, semantic structure, navigation and script loading order |
| `styles.css` | Visual design, responsive layouts, RTL overrides, design tokens and interaction states |
| `script.js` | Photo loading, scrapbook pages, draggable photo pile, timeline, videos, letters, scratch card, counter and visual effects |
| `js/config.js` | Recipient details, friendship date, media paths and closing message |
| `js/personalization.js` | Applies the configured recipient name to the page |
| `js/music.js` | Local audio / YouTube playback and player controls |
| `js/navigation.js` | Accessible responsive navigation menu, Escape handling and close-on-navigation behavior |
| `localization.js` | English/Arabic translations, saved language preference and RTL direction |
| `photos.json` | Ordered list of photo filenames loaded from `assets/photos/` |

### Design tokens

The top-level `:root` block in `styles.css` is the shared design-token source. It defines the existing color and font palette plus reusable surface, spacing, radius, shadow and motion values. Prefer these variables when styling new components so the page remains visually consistent.

### Accessibility foundation

The page includes a keyboard skip link, a labeled primary navigation, visible keyboard focus styles, reduced-motion handling and semantic section landmarks. New interactive controls should keep accessible names and visible focus states.

## Deploy to Netlify

The Netlify build creates a clean `dist/` folder containing only the website files and required media. Internal planning documents, local backups, screenshots and browser QA profiles are not published.

1. Push the `v-4` branch to `talaat97/sarwat_gift`.
2. In Netlify, choose **Add new site → Import an existing project** and connect that GitHub repository.
3. Select branch `v-4`.
4. Use the settings below (also defined in `netlify.toml`):
   - Build command: `bash scripts/build-netlify.sh`
   - Publish directory: `dist`
   - Environment variables: none
5. Deploy the site.