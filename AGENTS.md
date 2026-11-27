# This app lives on CodeAgent Remix

Every push to the default branch becomes a new version of the live app — or is refused, and the live version stays. Remix builds ONLY the latest push, 60 seconds after it, and checks it before it goes live. A refusal shows in the session chat ("didn't go live: …"), in the app's notifications and, in a CodeAgent session, as a note at the start of the agent's next turn. Fix what it names and push again. Limits: 30 push builds per app and 60 per owner per UTC day.

## remix.json — the contract (you may edit it)

- `kind`, `template` and `build` are fixed: never change them.
- `connect`: EVERY exact hostname the app (front or server) calls or loads anything from — `["api.example.com"]`; no wildcards, IPs, localhost; at most 20. A call to an undeclared host is refused before the build and blocked at run time.
- `secrets`: the front's API keys, each mapped to the `connect` hosts it may be sent to — `{"WEATHER_KEY": ["api.example.com"]}`; at most 20. The owner sets the values in Remix. In code write the placeholder `{{secret:WEATHER_KEY}}` (in a query value, the Authorization header or an X-… header) and call through the proxy: `` fetch(`${REMIX_PROXY}?url=${encodeURIComponent(url)}`) `` (`REMIX_PROXY` is a global).
- NEVER write a key, token or password in the code or the repo: the code is public.
- `server` / `env`: absent — this app has no server of its own. Adding one is a bigger change: ask the owner to do it from Remix.

## What gets built

- `index.html` at the root and the scripts it loads (`<script type="module" src="/src/main.tsx">` or `src/main.ts`), built with Vite into static files.
- The build output: at most 10 MB, 5 MB per file, 300 files.
- No external scripts, stylesheets, fonts, CDNs or analytics: everything is in the repo or an npm package the build bundles.
- Files nothing imports (scripts, tests, tooling) are never part of the app: their imports and hosts are not checked.
- `package.json`: a `build` script, registry versions only (no file:, git or URL specs), no overrides/resolutions/workspaces/peer or optional dependencies, at most 60 packages. The lockfile is `package-lock.json` (npm).

## Pictures, sounds, fonts, videos

- Ship them as FILES (png, jpg, jpeg, gif, webp, avif, ico, mp3, wav, ogg, m4a, aac, ttf, otf, woff, woff2, mp4, webm), e.g. under `assets/`. Import them from the code (`import ding from './assets/ding.mp3'`, Vite) or put them in `public/` and use a relative URL (`./ding.mp3`).
- They count toward their own 4.75 MB media limit, separate from the 2 MB code limit.
- NEVER embed them in code as base64 or `data:` URIs: that counts as code and is the usual way past the code limit.
- A PUBLIC app's push is reviewed on what it changes: up to 30 new or changed images per push, 1 MB each (looked at, SVGs and `data:` images in code included; PNG, JPEG, WebP, GIF, AVIF, SVG or a PNG-based ICO), fonts, and up to 20 new or changed sounds/videos per push (listened to and watched; about 20 minutes of sound or 2 minutes of video at most per push). Any other binary file is refused.

## Files the platform writes — do not edit

- `src/remix-art.ts`, `src/remix-fonts.ts`, `vite.config.ts`, `tsconfig.json`: the next change made in Remix rewrites them, and your edit is lost.
- `src/engine/**` in a game: the platform's game kit. Configure it through its options in your own files; never edit the kit.

## Size limits

- Code (every non-media file except package-lock.json): 2 MB. Media: 4.75 MB. Lockfile: 2 MB. At most 400 files.
- Ignored by Remix: dot-files and dot-folders (.github, .env…), node_modules/, dist/, and yarn/pnpm/bun lockfiles.
