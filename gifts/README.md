# Gift Configurations

Each folder in this directory represents one independent website.

## Current gifts

- `rawan/`: migrated from the existing working website. It preserves Rowan / روان, the March 5, 2024 start date, 38 photos, two videos, and the existing YouTube music ID.
- `sama/`: starter configuration only. Deployment is disabled until her own photos, videos, and messages are added.

## Add a new gift

1. Create `gifts/<gift-id>/config.json`, where the ID uses lowercase letters, numbers, and hyphens.
2. Create `photos/`, `videos/`, and `music/` folders inside the gift folder.
3. Put that recipient's media in those folders only.
4. Set `enabled` to `true` only when the content and deployment repository are ready.
5. Set `deployment.repository` to the target repository, e.g. `talaat97/<gift-id>-gift`.
6. Add photo filenames to `media.photos` in the order they should appear. Add video filenames to `media.videos`.
7. Set `media.heroPhoto` to one of the photo filenames, or leave it empty.
8. Set `media.music.youtubeVideoId` or add a local audio file under `music/` and set `media.music.audioFile`.
9. Add custom English and Arabic copy under `content`. Supported keys are:
   - `heroSubtitle`
   - `introBody`
   - `introSignature`
   - `friendshipDescription`
   - `scratchMessage`
   - `envelopeMessage`
10. Create the target GitHub repository and ensure the `GIFTS_DEPLOY_TOKEN` can write to it. Run the deployment workflow first; it creates the `gh-pages` branch. Then enable GitHub Pages in the target repository's **Settings → Pages**, selecting **Deploy from a branch**, `gh-pages`, and the root folder.

## Build and preview one gift locally

From the project root:

```powershell
node scripts/build-gift.mjs rawan
python -m http.server 5500 --directory dist
```

Open `http://localhost:5500`. To preview another enabled gift, replace `rawan` with its ID.

## Automatic deployment

The `Deploy Gift Websites` workflow runs on pushes to `v-4` and deploys every enabled gift to the repository configured in its JSON file. Run it manually from GitHub Actions with a specific gift ID to deploy only that website, or use `all`.

The central repository must have a GitHub Actions secret named `GIFTS_DEPLOY_TOKEN`. Use a fine-grained personal access token restricted to the target gift repositories, with repository Contents read/write permission. Never put the token in a config file or commit it.
