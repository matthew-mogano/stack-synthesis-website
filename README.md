# Stack Synthesis website

The landing page and booking flow for Stack Synthesis, "The Assembly of Solutions": a solutions architect that finds the limits in a company's software, then designs and delivers the fix. Front-end only, with no backend or environment configuration.

**Booking** requests are emailed through EmailJS from `src/services/bookingEmail.js`. Only public identifiers belong there: never add the private key. Times are requests, confirmed by reply; nothing is reserved automatically.

## Getting started

You need Node.js 20.19+, 22.13+ or 24+, with npm.

```sh
npm ci
npm run dev
```

Open the URL Vite prints, normally <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally (build first) |
| `npm run lint` | Run ESLint |

There is no automated test suite yet.

Built with React 19, React Router 7 and Vite 8, with GSAP, three.js, simple-icons and the React Bits LogoLoop, using plain CSS. Fonts load from Google Fonts.

## Project structure

```text
public/brand/           Logo, nav mark, favicon
public/os/              Vintage desktop: wallpaper, Notepad window, icons (see LICENSES.txt)
public/art/             Story drawing, and the cutouts used in the collages (zine/)
docs/                   The idea behind the hero background
src/
  App.jsx               Layout and routes
  tokens.css, base.css  Colours, type, spacing, base rules
  index.css, home.css   Shared styles, home page styles
  data/content.js       Copy
  components/
    Hero.jsx            Sticky note and perpetually typed motto
    NodeField.jsx       Generative hero background
    HoloStack.jsx       3D stack controls (scene in holoScene.js, fallback in StackDiagram.jsx)
    Services.jsx        What we do: five stacked pop-ups, new background each time one closes
    Bottleneck.jsx      Error windows, crash screen, then a console with six events (its lines are in data/log.js)
    ProcessSketch.jsx   Pencil drawings for the unrouted Process page
    DraftField.jsx      Generative drafting grid on the About page (idea in docs/plumb-and-drift.md)
    Lasts.jsx           Technology carousel
    Blueprint.jsx       Redesign, Rebuild, Reclaim: poster pile assembled by a slider
    reactbits/          LogoLoop, third-party. See its LICENSE.md
  pages/                Home, About, Contact, Book, Legal, ComingSoon (Process is kept but not routed)
```

`Process.jsx` (How We Work) is finished but switched off. To restore it, give it a route in `App.jsx`, link it, and add `&family=Architects+Daughter` to the font link in `index.html`.

`PeopleGrid.jsx` and the history and people data are from the previous placeholder site. They are kept but not shown. `App.css`, `src/assets/`, `public/icons.svg` and `public/favicon.svg` are unused.

All motion respects the reduced-motion setting.

## Pages

| Path | Shows |
| --- | --- |
| `/` | Landing page |
| `/about` | The man behind the blueprint: `FOUNDER` in `content.js` |
| `/contact` | Basic inquiry form, sent by `src/services/contactEmail.js` |
| `/book?type=consultation` | Consultation booking |
| `/privacy`, `/terms` | Privacy Policy and Terms of Service, from `src/data/legal.js` |
| `/services`, `/partners`, `/careers` | Not built yet, and not linked |

Add `&topic=<id>` to a consultation link to preselect a limitation. IDs are in `LIMITS` in [`content.js`](src/data/content.js).

## Editing content

Page titles and search descriptions are in `src/data/seo.js`; the sitemap is `public/sitemap.xml`. Copy is in `src/data/content.js`; a few headings are in `src/pages/Home.jsx`. The founder section is `FOUNDER` there. Colours and fonts are in `src/tokens.css`; font links are in `index.html`.

## Deployment

Run `npm run build` and upload the contents of `dist/` to any static host.

- **Configure a fallback to `index.html`.** Routing happens in the browser, so without it, opening or refreshing a URL such as `/about` will usually return a 404.
- **Serve from the domain root.** Hosting in a subfolder requires setting Vite's `base`, setting `basename` on `BrowserRouter` in `src/main.jsx`, and prefixing any photo paths.

## Before launch

- [ ] In EmailJS: set To and Reply-To on both templates, and restrict sending to the live domain
- [ ] Replace the sample days and times with real availability
- [ ] Confirm the draft copy: story, architect, pop-ups and limitations
- [ ] Confirm the carousel lists only technologies you work with
- [ ] Confirm the rights to every picture cut up in `public/art/zine/` and `public/art/tools/`
- [ ] Build or remove the unlinked routes and unused files
