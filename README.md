# Angelbert G. Agustin — Portfolio

A one-page, responsive portfolio: About, Skills, Projects (VaultX Banking System), Education & experience, and Contact.

The page is drawn from a single file: `src/site/site.json`. Every text, link and section is edited there.

## Customize

### Replace the photo
The only photo on the page is the portrait in the About section. It is a placeholder (`public/site/story-2.webp`, shown at `site/story-2.webp`).
Replace that file with your own photo, keeping the same file name (a tall, 2:3 image works best, e.g. 1200×1800).
Update the `alt` text of the About `media` in `src/site/site.json` to describe your photo, e.g. "Portrait of Angelbert G. Agustin".

The hero has no picture on purpose, so the name, role and tagline lead the first screen and no stock image is mistaken for you.

### Edit text
Open `src/site/site.json`:
- Hero: `sections[0]` — `title`, `kicker` (role) and `lede` (tagline).
- About: the `story` section's `paragraphs`.
- Skills: the `showcase` section's `items` (Java, JavaScript, HTML, CSS).
- Education & experience: the `timeline` section's `items`. Add your school and years here — nothing has been invented for you.

### Set the VaultX project link
In the `offer` section (id `projects`):
- `text` is a generic placeholder description — replace it with what VaultX really does.
- `action.href` currently points to `#contact` so the button never opens a broken page.
  Change it to your real project URL (for example your GitHub repository), e.g.
  `"action": { "label": "Open project", "href": "https://github.com/your-name/vaultx" }`.

### Review the Instagram link
The Instagram link in `footer.links` is kept exactly as supplied:

`https://www.instagram.com./itszz_agstnbert?jplx=MTYzR2anl1MXluaA==`

Warning: the domain `www.instagram.com.` has an unusual trailing dot and the `jplx` query value looks like a share token.
Please check that it opens your profile. The usual form is `https://www.instagram.com/itszz_agstnbert`.
It has not been changed for you.

### Contact
The contact form keeps each message (email, name, message) for you under "Sign-ups" in the app menu.
The footer email link opens `mailto:agustineangelbert@gmail.com`.

### SEO and social preview
`title` and `description` at the top of `src/site/site.json` fill the page title, meta description, Open Graph and Twitter card tags.
Once you know your public URL, add it as the canonical link if your host does not do it for you.

## Deploy to a public URL

The simplest way: use the Share / Publish button of this app to get a public shareable link.

To host it yourself, build the static site:

```
npm install
npm run build
```

This writes the finished site to the `dist/` folder. Publish that folder with any static host:

- **Netlify** — drag the `dist/` folder onto https://app.netlify.com/drop, or connect your repository with build command `npm run build` and publish directory `dist`.
- **Vercel** — import the repository at https://vercel.com/new; it detects Vite (build `npm run build`, output `dist`).
- **GitHub Pages** — push the repository, then add a GitHub Actions workflow that runs `npm ci && npm run build` and deploys `dist/` (Settings → Pages → Source: GitHub Actions).

Each host gives you a public URL (e.g. `your-name.netlify.app`) you can share with recruiters, teachers and classmates.
