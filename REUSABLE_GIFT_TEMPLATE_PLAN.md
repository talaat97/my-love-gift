# Reusable Gift Website Architecture

## Goal

Maintain one shared vanilla HTML/CSS/JavaScript website template and deploy each recipient's gift as an independent GitHub Pages website.

## Current baseline

- Source repository: `talaat97/my-love-gift`
- Stable deployment branch: `v-4`
- Working branch: `feature/reusable-gift-template`
- Current site: Rowan / روان
- Existing media: 38 photos, 2 local videos, YouTube music configuration
- Existing deployment: GitHub Pages from the `v-4` branch

The stable branch and its current deployment must remain unchanged until the new pipeline is validated.

## Target repository layout

```text
my-love-gift/
  index.html
  styles.css
  script.js
  localization.js
  js/                         # Shared browser behavior
  gifts/
    rawan/
      config.json
      photos/
      videos/
      music/
    sama/
      config.json
      photos/
      videos/
      music/
  scripts/
    build-gift.mjs
    list-gifts.mjs
  .github/workflows/
    deploy-gifts.yml
```

Shared template code stays at repository root. Every recipient-specific value and media file belongs to that recipient's folder.

## Recipient configuration

Each `gifts/<id>/config.json` defines:
- Stable gift ID and target repository.
- Recipient English and Arabic names, and gender where Arabic grammar requires it.
- Friendship / relationship start date.
- Ordered photos, optional hero photo, videos, and music.
- Configurable recipient-specific copy in English and Arabic.

The build process validates the configuration and all referenced media files, copies only the shared website and selected gift assets into `dist/`, and generates the runtime configuration and photo manifest. It must reject invalid IDs, missing files, unsafe paths, and missing required fields.

## Independent websites and deployment

- `gifts/rawan` publishes to `talaat97/rawan-gift`.
- `gifts/sama` publishes to `talaat97/sama-gift`.
- Each target repository serves its own `gh-pages` branch through GitHub Pages.
- A central GitHub Actions workflow builds each registered gift and publishes it to the configured target repository.
- External repository writes use a GitHub Actions secret containing a fine-grained token limited to the gift repositories. Never commit tokens or credentials.
- Adding a gift means adding its folder/configuration, creating its target repository, granting that repository to the deployment token, enabling Pages from `gh-pages`, and pushing the change. Its build/deploy then runs automatically.

## Compatibility and safety requirements

1. Preserve the current Rowan / روان appearance and behavior.
2. Keep the existing stable `v-4` branch and deployment untouched during implementation.
3. Keep shared design, animation, interaction, accessibility, and localization code common.
4. Keep all recipient media isolated by gift folder and only publish the selected gift's assets.
5. Scope saved language preferences by gift ID so separate sites do not overwrite each other's language choice.
6. Keep paths relative so each GitHub Pages repository URL works under its repository subpath.
7. Do not autoplay audio in a way that bypasses browser restrictions; preserve the current user-visible playback controls and fallback behavior.
8. Do not publish planning files, backups, QA profiles, or other recipients' media in a gift build.

## Validation and release

- Build Rowan and Sama independently.
- Validate JSON, file references, output contents, and JavaScript syntax.
- Compare the Rowan output against the current site and manually smoke-test desktop/mobile, Arabic/English, photos, videos, music controls, timeline, and interactive sections.
- Verify each output contains only that recipient's media/configuration.
- Configure and test one external Pages target before enabling deployment for all gifts.
- Merge into `v-4` only after acceptance; the existing production URL remains unchanged until that release is approved.
