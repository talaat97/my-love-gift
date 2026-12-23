# My Love Gift — reusable website template

A shared static HTML/CSS/JavaScript template for creating personalized gift websites. Each recipient has an isolated configuration and media folder, and each enabled gift is published to its own GitHub Pages repository.

## Architecture

- Shared website code stays at the repository root.
- Recipient content and media live under `gifts/<gift-id>/`.
- `scripts/build-gift.mjs` builds only the selected recipient into `dist/`.
- `scripts/list-gifts.mjs` discovers enabled gifts for deployment.
- `.github/workflows/deploy-gifts.yml` publishes each enabled build to its configured target repository.
- The original `v-4` Pages workflow is retained separately until the new sites are verified.

## Current gifts

| Gift ID | Display name | Target repository | Status |
|---|---|---|---|
| `rawan` | Rowan / روان | `talaat97/rawan-gift` | Enabled; migrated from the existing website |
| `sama` | Sama / سما | `talaat97/sama-gift` | Starter config only; disabled until her content is added |

See [gifts/README.md](gifts/README.md) for the full configuration guide.

## Build and preview locally

Run these commands from the repository root:

```powershell
node scripts/build-gift.mjs rawan
python -m http.server 5500 --directory dist
```

Open http://localhost:5500. The build validates the selected gift's configuration and referenced media before generating the website.

## Personalizing a gift

Edit only that recipient's `gifts/<gift-id>/config.json` and media folders:

- Recipient name, Arabic name, and gender.
- Relationship start date.
- Ordered photos and optional hero photo.
- Videos and local audio / YouTube music.
- Custom English and Arabic copy.

Never put one recipient's personal photos or videos in another recipient's folder.

## Automatic deployment

The gift deployment workflow runs on pushes to `v-4` and publishes every enabled gift. It can also be run manually for one gift ID or for `all`.

One-time setup:

1. Create each target repository (for example, `rawan-gift` and `sama-gift`). The target repositories should be public when using GitHub Pages on the current Free plan.
2. Create a fine-grained personal access token restricted to the target gift repositories, with **Contents: Read and write** permission.
3. In this template repository, add the token under **Settings → Secrets and variables → Actions** with the name `GIFTS_DEPLOY_TOKEN`.
4. Set a gift's `enabled` value to `true` only after its config and media are complete.
5. Run the **Deploy Gift Websites** workflow for that gift, or merge the approved changes into `v-4` to deploy all enabled gifts. The first successful run creates the target repository's `gh-pages` branch.
6. After that branch exists, open the target repository's **Settings → Pages**, choose **Deploy from a branch**, select `gh-pages` and the root folder, then save.

Do not try to select `gh-pages` in Pages settings before the first deployment creates it. Never commit deployment tokens or other credentials.

## Safe release workflow

Work on a feature branch, build and preview each gift independently, inspect the output to ensure it contains only that recipient's media, then merge into `v-4` only after approval. The existing production deployment remains untouched while changes stay on the feature branch.
