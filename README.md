# Jin Wang · Academic Homepage

Personal academic homepage of **Jin Wang** — a graduate student working on multimodal large language models (MLLMs), post-training, and GUI agents, supervised by Prof. Yangyang Guo in the Colab group at Beijing University of Aeronautics and Astronautics (BUAA).

Built with **React 19 + Vite 7**, derived from the open-source [anleeno-academic](https://github.com/Anleeno/anleeno-academic) template.

## Features

- Profile, news, publications, experience, awards, and projects — all driven by JSON configuration (no component edits needed for content).
- One-click citation copy, interactive paper previews, and a built-in PDF reader for the résumé.
- Fully responsive layout with a glass-effect navigation bar and a theme palette derived from the personal logo.
- Schema-validated configuration, ESLint, automated tests, and GitHub Pages auto-deployment via GitHub Actions.

## Run locally

Node.js 22+ is recommended.

```bash
npm install
npm run dev
```

Other commands:

| Command                     | Purpose                                   |
| --------------------------- | ----------------------------------------- |
| `npm run build`             | Build the website for publishing          |
| `npm run preview`           | Preview the production build locally      |
| `npm run lint`              | Check source code style and common errors |
| `npm run validate:config`   | Validate configuration files              |
| `npm test`                  | Run automated tests                       |

## Customize

All site content lives in `config/*.json`; images, logo, and résumé go in `src/assets/`.

| Content                       | File                                  |
| ----------------------------- | ------------------------------------- |
| Site title & description      | `config/site.json`                    |
| Profile, title, social links  | `config/hero.json`                    |
| Biography & quote             | `config/about.json`                   |
| News                          | `config/news.json`                    |
| Publications                  | `config/publications.json`            |
| Experience                    | `config/experience.json`              |
| Awards                        | `config/awards.json`                  |
| Projects                      | `config/projects.json`                |
| Theme colors                  | `config/theme.jsonc`                  |

After editing, run `npm run validate:config` to check your changes.

## Deploy (GitHub Pages)

The included workflow (`.github/workflows/deploy-pages.yml`) deploys the `main` branch to GitHub Pages after lint, tests, and build all pass.

1. Create a repository named `yyfl2zju.github.io` (for the root site) or any name (for a project site).
2. Push to `main`.
3. Open **Settings → Pages** and select **GitHub Actions** as the source.

For a project URL such as `username.github.io/repo/`, set `base` in `vite.config.js` to `/repo/`. Keep `base: '/'` for the root `username.github.io` site or a custom domain.

## License

The website code is available under the [MIT License](LICENSE). Personal content and media are excluded and may not be reused without permission; see [CONTENT-LICENSE.md](CONTENT-LICENSE.md).
