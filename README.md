# My Portfolio

My personal site: who I am, what I'm studying, the projects I've shipped, and how to reach me.

Live: [Aditya B Koparde Portfolio](https://adityabkoparde.vercel.app/)

Built by hand — no framework, no build step, no dependencies. Three files and an image folder that run anywhere static files are served.

## What's here

| Section | What it shows |
| --- | --- |
| Hero | Name, what I do, résumé download, current availability |
| About | Background, what I'm working on now, where I'm based |
| Education | B.Tech CSBS at VTU, plus school — as a dated timeline |
| Skills | Grouped by kind: languages & data, tools |
| Projects | Live builds with stack notes and links to the code |
| Languages | English, Hindi, Marathi, Kannada |
| Contact | Form that opens a mail draft, direct email with copy-to-clipboard, LinkedIn and GitHub |

## Stack

| Layer | Choice |
| --- | --- |
| Markup | Hand-written HTML (`index.html`) |
| Styling | CSS with `@layer tokens, base, layout, components, motion` — design tokens, no utility framework |
| Behaviour | Vanilla JavaScript (`script.js`), content rendered from one `CONFIG` object |
| Type | Bricolage Grotesque (display) + Instrument Sans (body), loaded from Google Fonts with system fallbacks |
| Hosting | Any static host — currently Vercel |

## Run it locally

Any static file server works. From the repository root:

```bash
# option 1 — Python, already on most machines
python3 -m http.server 8000

# option 2 — Node
npx serve .
```

Then open <http://localhost:8000>. Opening `index.html` directly from the filesystem also works, since nothing is fetched over XHR.

## Editing the content

All content lives in **one block at the top of `script.js`**, between `EDIT THIS BLOCK` and `END EDIT BLOCK`. Nothing else needs touching for a copy change.

```js
const CONFIG = {
  name: "Aditya B Koparde",
  role: "…",              // hero line under the name
  availability: "…",      // the dot + text strip
  about: ["…", "…"],      // paragraphs
  now: "…",               // About sidebar
  basedIn: "…",
  education: [{ year, title, org, note }],
  skills: [{ group, items: ["…"] }],
  projects: [{ year, title, text, stack, live, repo }],
  languages: [{ name, level }],
  email, linkedin, github, footer
};
```

- **Add a project:** append an object to `projects`. `live` or `repo` can be omitted and that link won't render.
- **Add a skill:** add the string to the relevant group's `items`, or add a new `{ group, items }` entry.
- **Résumé:** replace `Aditya_B_Koparde_Resume.pdf` at the root, keeping the filename (or update `resume` in `CONFIG`).
- **Photo:** replace `images/profile.jpg` — a portrait crop works best; it's displayed at 340×420 with `object-position: top`.

## Project structure

```
.
├── index.html          # markup: header, hero, sections, footer
├── style.css           # tokens + layout + components + motion
├── script.js           # CONFIG content, rendering, theme, nav, form
├── images/
│   ├── profile.jpg     # portrait
│   └── og.png          # 1200x630 link-preview card
├── Aditya_B_Koparde_Resume.pdf
├── LICENSE
└── README.md
```
