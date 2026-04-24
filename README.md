# Living Rubin Broker Wiki

Minimal, GitHub-editable documentation site for comparing Rubin/LSST alert brokers. The site is optimized for:

- short, source-backed broker pages
- a generated broker comparison table
- clean separation between sourced facts, explicit caveats, and undocumented interfaces
- GitHub Pages deployment with a single repo

## Stack

- Docusaurus 3
- Markdown/MDX content in `content/`
- generated comparison data from broker frontmatter via `scripts/generate-broker-data.mjs`
- local search via `@easyops-cn/docusaurus-search-local`

## Project structure

- `content/brokers/` contains one page per broker
- `content/rubin-interface.mdx` contains the Rubin alert-stream interface guide
- `content/science-use-cases.mdx` maps science goals to broker requirements
- `content/glossary.mdx` defines recurring Rubin broker terms
- `content/sources/` aggregates papers, docs, repos, and Rubin references
- `templates/broker-template.mdx` is the copyable broker page template
- `src/generated/brokers.generated.ts` is generated from broker frontmatter and powers the comparison UI

## Local development

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm start
```

The `start`, `build`, and `typecheck` scripts automatically regenerate the broker index from frontmatter before they run.

## Build

```bash
npm run build
```

## Editing workflow

For existing pages, use the **Edit this page** link on the deployed site. It opens the exact Markdown file in GitHub's browser editor. Contributors can make the change, click **Propose changes**, and open a pull request without cloning the repo.

For new broker pages:

1. Copy `templates/broker-template.mdx` into `content/brokers/`.
2. Fill in frontmatter first. That drives the comparison page and badges.
3. Add the new page to `sidebars.ts`.
4. Add or update sources in the page body. If something is uncertain, write the limitation as a factual caveat.
5. Run `npm start` or `npm run build` to regenerate the comparison data if editing locally.

## GitHub Pages deployment

The repo includes `.github/workflows/deploy.yml`, which builds and publishes the site through GitHub Actions.

Recommended setup:

1. Create a GitHub repository for this folder.
2. Push the default branch, usually `main`.
3. In GitHub, open `Settings` -> `Pages`.
4. Set `Source` to `GitHub Actions`.
5. Use either:
   - `your-user.github.io` for a user/org site served at `/`
   - any other repository name for a project site served at `/<repo>/`
6. The workflow sets `GITHUB_OWNER` and `GITHUB_REPO` automatically during the build.

If you use a custom domain, set `GITHUB_PAGES_URL` and `DOCUSAURUS_BASE_URL` in the workflow or repository environment.

## Content rules

- Every important claim should have a cited source or a plain caveat.
- Do not publish hackathon notes as facts unless a stable source supports them.
- Prefer concise tables and “what this means for you” summaries.
- Avoid placeholders and process notes in published pages.
