# Pixevora

**Explore Beyond the Lens.** Pixevora is a non-commercial, independent photography journal and portfolio project. It pairs original essays and small thematic exhibitions with live discovery powered by Unsplash.

## The experience

- A warm-paper editorial theme and a charcoal exhibition theme, with Cormorant Garamond and Manrope self-hosted through Fontsource.
- Eight Pixevora-curated collections, five original essays, an editorial visual journal, and a Luca Bravo photographer spotlight.
- Live photo discovery with shareable search, orientation, color, and sort filters, plus controlled pagination.
- Dedicated photograph pages with attribution, available camera and location details, tags, sharing, and a link to the original on Unsplash.
- A browser-local saved gallery, theme preference, keyboard navigation, responsive photography, and reduced-motion support.
- A brand asset kit in `public/brand`. The two cinematic brand illustrations in `public/images` were created with ImageGen and are labeled on the site. Editorial and live galleries credit the real photographs individually.

<details>
<summary>ImageGen prompts for the brand illustrations</summary>

**Homepage cover** (`public/images/hero.webp` and `public/images/hero-small.webp`)

> Photorealistic-natural, original cinematic banner photography for the opening cover of a luxury independent photography journal, wide landscape composition. Jagged Dolomite-like mountain range towering out of a dense mist-filled valley at blue hour, pale muted olive-charcoal fine-art film tones, a single large serrated summit on the right half lit with a hint of warm late light, pine forest slopes in deep shadow and a still dark tarn reflecting mist at the bottom, spacious atmospheric dark left central negative space for separately overlaid cream typography. Editorial field photography on fine-grain 35mm film, profound sense of scale, authentic texture, no people, no text, no graphics, no borders. Landscape 16:9 editorial cover.

**Editorial statement** (`public/images/statement.webp`)

> Photorealistic-natural original fine-art editorial landscape banner for Pixevora photography journal, panoramic horizontal composition, a black sea of fine ripples meets fog and a single dark rugged ocean stack low on the far right, muted gray-green coastal dusk, subtle fine-grained film, deep near-black margins with gray mist in the middle, calm and spare. Leave central negative space for a separately typeset title. No text, no people, no graphics.

</details>

## Run locally

Requires Node.js 24 LTS and npm. With a Node version manager, use the version in `.nvmrc`.

```sh
npm ci
```

If you do not already have an environment file, copy `.env.example` to `.env.local` and set your Unsplash access key. An existing environment file can be left in place. Next.js loads the standard environment files automatically.

| Variable              | Scope                                                                                                                                 |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `UNSPLASH_ACCESS_KEY` | Server runtime. Enables public photo, search, and photographer requests.                                                              |
| `UNSPLASH_SECRET_KEY` | Optional and unused. Pixevora has no OAuth flow.                                                                                      |
| `SITE_URL`            | Canonical origin, defaulting to `https://pixevora.netlify.app`. Set it for builds and server functions when using a different origin. |

```sh
npm run dev
```

Open `http://localhost:3000`. Homepage photography, editorial collections, essays, and saved photos can be used without Unsplash credentials. A key is needed to test live search and the latest photographer selections.

| Script              | Purpose                                                               |
| ------------------- | --------------------------------------------------------------------- |
| `npm run dev`       | Run the development server.                                           |
| `npm run build`     | Create a production build without live API requests.                  |
| `npm run start`     | Run the production build locally.                                     |
| `npm run lint`      | Run the Next.js ESLint rules.                                         |
| `npm run typecheck` | Generate Next.js route types and run strict TypeScript checks.        |
| `npm test`          | Run focused tests for search parameters, photo URLs, and attribution. |
| `npm run format`    | Format project source with Prettier.                                  |

## Architecture

- `src/app` contains Next.js App Router pages, metadata, and internal Route Handlers.
- `src/components` contains the responsive site shell, editorial components, galleries, and client interactions. TanStack Query handles client caching and request cancellation. Zustand holds local saves.
- `src/lib/editorial.ts` defines the editorial photographs, collection searches, and stories. The collections are Pixevora editorial selections.
- `src/lib/unsplash.ts` validates and normalizes Unsplash responses on the server. Its routes accept bounded filters, page numbers, and safe identifiers against a fixed upstream host. Identical upstream requests are coalesced in a running instance, with short-lived Next.js and CDN caching. Transient errors carry a friendly message, and quota exhaustion returns HTTP 429 with a retry window.
- `public/brand` includes SVG and PNG logo variants, SVG and ICO favicons, an Apple touch icon, and an Open Graph image.

## Unsplash integration

Public requests authenticate server-side with the access key. Browser JavaScript receives only the fields used in the gallery. Rendered images load directly from the Unsplash CDN and keep the tracking parameters supplied by the API. Photo credits link to photographer profiles and Unsplash with Pixevora referral tags. The saved gallery stores only the photograph references and display metadata needed to show saved items.

Pixevora offers an outbound **View on Unsplash** link. Viewing, saving a reference for later, or sharing a Pixevora page does not initiate a download or put an image to use elsewhere. Any future download or photo-use feature would need to invoke the provided download-tracking endpoint.

Shared links use Pixevora’s branded Open Graph artwork. Unsplash photographs appear with their credits on the site.

[Unsplash API documentation](https://unsplash.com/documentation) · [API guidelines](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines) · [API terms](https://unsplash.com/api-terms)

## Deploy from GitHub to Netlify

1. Create the intended GitHub repository and add the project. Review tracked files before pushing. Commit the npm lockfile and the placeholder-only example file. Keep local environment files out of Git.
2. In Netlify, import an existing project from GitHub and select the repository and production branch. The repository root contains `netlify.toml`, which sets `npm run build` and the `.next` publish directory. Netlify automatically supplies the OpenNext adapter for the App Router and server functions.
3. In **Project configuration → Environment variables**, add `UNSPLASH_ACCESS_KEY` with access to Functions. Add `SITE_URL` for Builds and Functions if you need to override the default canonical origin. Use `https://pixevora.netlify.app` if that subdomain is assigned to the project.
4. Deploy. Check the homepage, open a nested collection or story URL directly, then run a Discover search and open a live photo. Confirm that the rendered image URL belongs to Unsplash and that the response and page source contain no credentials.

The project is configured for Netlify. A successful local build verifies Next.js compilation and route generation. A Netlify deployment and an account-specific API check are separate steps.

[Netlify’s Next.js runtime documentation](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)

## Limits and future work

- Live discovery depends on Unsplash availability and the application’s assigned quota. The editorial archive remains available when the live service is unavailable. The application uses bounded pages, caching, and per-instance throttling. Unsplash enforces the shared upstream quota across serverless instances.
- Saves stay in the current browser and are lost when its site storage is cleared. Browsers that block storage can still save during the current session.
- Future improvements include broader editorial commissions, more photographer spotlights, and shared quota telemetry if traffic warrants it. Applying for Unsplash production access requires separate approval from Unsplash.
