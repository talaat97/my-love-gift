# Reusable Gift Template — Implementation Tasks

## Phase 1 — Isolate the current gift
- [ ] Create the working feature branch from the known-good `v-4`.
- [ ] Move the current Rowan / روان configuration and all 38 photos into `gifts/rawan/`.
- [ ] Move both current videos into `gifts/rawan/videos/`.
- [ ] Preserve the current YouTube music ID and all existing recipient details.
- [ ] Keep the root-level shared favicon and template code separate from recipient media.

## Phase 2 — Make the template configuration-driven
- [ ] Define and document the recipient configuration schema.
- [ ] Replace hard-coded recipient-specific copy with configurable content keys.
- [ ] Support English and Arabic custom content without breaking existing localization.
- [ ] Scope language persistence by gift ID.
- [ ] Preserve all existing interactions and responsive styling.

## Phase 3 — Build and validate each gift
- [ ] Implement a safe, deterministic build script accepting a gift ID.
- [ ] Validate configuration, asset paths, and required media files.
- [ ] Generate the runtime configuration and photo manifest.
- [ ] Ensure output contains only shared files plus the selected gift's content.
- [ ] Build Rowan and Sama and inspect both output folders.
- [ ] Run syntax checks and local smoke tests.

## Phase 4 — Separate GitHub Pages deployments
- [ ] Add a gift registry / matrix discovery script.
- [ ] Add a GitHub Actions workflow to build each configured gift.
- [ ] Publish each build to its configured external repository's `gh-pages` branch.
- [ ] Configure a fine-grained deployment token as a GitHub Actions secret.
- [ ] Create `rawan-gift` and `sama-gift` repositories and enable Pages from `gh-pages`.
- [ ] Test one gift deployment before enabling both.

## Phase 5 — Documentation and release
- [ ] Document how to add a recipient and deploy a new site.
- [ ] Confirm the existing production site remains unaffected until merge.
- [ ] Review the complete diff and obtain approval before merging to `v-4`.
