# Zone Group Investments & Consulting

The website for Zone Group Investments & Consulting, built as a sibling to
the Zone Real Estate site. Plain HTML, CSS and JavaScript. No build tools,
no dependencies, no monthly fees.

Double-click `index.html` to see it. Everything works offline except the
web fonts, which need an internet connection.

**Before you publish anything, do Step 1.** The contact details in the
file right now are placeholders.

---

## The design decisions

**It is deliberately the same site, in a different key.** Real Estate and
Investments & Consulting share the typefaces, the layout rhythm, the
button proportions, the card geometry, the reveal-on-scroll system, the
detail panel and the responsive breakpoints. Someone who has seen one
should recognise the other as family. The palette is what separates them.

**Progression runs left to right, and upward.** Real Estate has one rule —
flow down and to the right, like water. This site has the equivalent rule
for a company that plans things: timelines draw rightward, milestones
activate in order, the consulting chain climbs, content rises into place.
If you add anything later, make it advance the same way.

**Palette: deep forest with muted gold, and gold used sparingly.** Green
carries growth and stability, gold carries value. There is no solid gold
fill anywhere on the site — the secondary button is outlined, not filled —
because a page with a lot of gold on it stops reading as an advisory firm
and starts reading as a private bank.

**Signature: the trajectory spine.** Down the right edge on wide screens.
It is not decoration. Each node is a real section of the page, it fills as
you descend, and the node for the section you are reading lights up and
names itself. The company's whole argument runs Ideja → Realizimi, so the
page's progress indicator does the same thing.

**Second signature: the timeline.** "Nga ideja te realizimi" draws its rail
across and lights its eight milestones one after another, in order. It is
the clearest single statement of what the company does.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Planning grid | Behind everything | Creeps up and right on a 64s cycle. Masked at the edges so it never looks like a table. |
| Colour fields | Behind everything | Two very soft blurred fields on 58s and 71s cycles. Low opacity on purpose. |
| Reveal | All content | Rises 22px into place on a gentle overshoot. Shorter and calmer than the Real Estate curve — advisory work should not bounce. |
| Trajectory spine | Right edge, desktop | Fills with scroll, marks passed sections, names the current one. |
| Hero diagram | Hero | The value chain drawing itself once, nodes lighting as the line reaches them. |
| Timeline | "Nga ideja te realizimi" | Rail draws across; milestones activate in sequence, timed to the draw. |
| Phase strip | Project section | Five segments filling in order. |
| Section rules | Between sections | A light travelling along a hairline, left to right. |
| Card hover | Service cards | A gradient hairline draws across the top edge; the card lifts and its icon shifts right. |
| Chip selection | Contact form | The active state floods in from the left, exactly as the Real Estate filter buttons do. |
| Wordmark | Header and footer | A node travelling a short rule, holding, returning. |

All of it stops under **prefers-reduced-motion**, with content left visible
and anything that would normally draw itself shown already drawn. Nothing
is left stuck invisible or half-finished.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `content.js` | Contact details, all services, timeline, reasons, steps, form options | **Yes — this is your file** |
| `images/` | The three section illustrations | **Yes, if you get photography** |
| `index.html` | Page structure and the longer prose | Only to change wording in the sections |
| `style.css` | All visual design and CSS animation | Only to change the look |
| `script.js` | Builds the cards, panels and form | No |
| `motion.js` | The motion engine | No |

---

## Step 1 — Your contact details

At the top of `content.js`:

```js
const DISPLAY_PHONE = "+383 49 588 211";   // what visitors see
const CALL_PHONE    = "+38349588211";      // what actually gets dialled
const EMAIL         = "info@zonegroup-ks.com";
const ADDRESS       = "Baza Prishtinë & Mitrovicë";
const HOURS         = "E hënë – E shtunë, 09:00 – 18:00";
```

**All five of these are placeholders.** The phone number was carried over
from the Real Estate site and the email address does not exist yet. Change
them before the site goes live.

**DISPLAY_PHONE** is what visitors see — reformat it however you like.
**CALL_PHONE** is what gets dialled: country code, then digits only, no
spaces.

**EMAIL matters more than usual here.** The consultation form has no
server behind it — it composes an email and opens the visitor's mail
program with everything filled in. If that address is wrong, the form
silently does nothing useful.

---

## Step 2 — Your services

The eight services in `content.js` each become a card and a detail panel.
One block per service:

```js
{
  id: "investime",
  icon: "investment",
  title: "Investime",
  headline: "Kapitali ka më shumë vlerë kur drejtohet me strategji.",
  summary: "Një ose dy rreshta për kartelën.",
  text: "Paragrafi i gjatë, kur hapet paneli.",
  list: [ "Çfarë përfshin", "Një rresht për secilin" ],
  outcome: "Çfarë merr klienti në fund."
}
```

- **To add one:** copy a block from `{` to `}` including the comma, paste
  it, change the values.
- **To remove one:** delete the whole block and its comma.

`icon` must be one of: `investment`, `consulting`, `technical`, `project`,
`strategy`, `feasibility`, `diligence`, `operations`.

**If you add a service, add it to two other places** or the form will not
line up with the cards:

1. `REQUEST_OPTIONS`, further down `content.js` — the selectable chips.
2. `SERVICE_TO_OPTION` in `script.js` — this maps a service `id` to the
   chip that gets ticked when someone clicks "Kërko konsultim" from inside
   its panel. Without an entry the button still works, it just does not
   pre-select anything.

---

## Step 3 — The section text

The longer prose — hero, section headings, the paragraphs in Investime,
Këshillim biznesor, Menaxhim projektesh and so on — lives in `index.html`,
in the section it belongs to. It is plain text between the tags. Editing it
is safe as long as you leave the tags alone.

Everything that repeats — services, timeline, chain, control board,
sectors, reasons, steps, form chips — is in `content.js` instead.

---

## Step 4 — Images

The site ships with three drawn illustrations so it looks finished straight
away, and they are on-palette by construction:

| File | Where | What it shows |
|---|---|---|
| `images/investime.svg` | Investime | Phased investment structure |
| `images/projekte.svg` | Menaxhim projektesh | Phases, bars and milestones |
| `images/teknik.svg` | Këshillim teknik | Requirements, two alternatives, evaluation |

To use photography instead:

1. Put the files in `images/`.
2. Name them simply, with no spaces and **no Albanian special characters** —
   `takim-strategjik.jpg`, not `takim strategjik ë.jpg`. Web servers handle
   ë and ç in filenames badly.
3. Change the `src` on that `<img>` in `index.html` to match exactly.

Resize to about 1400px wide first. Straight-from-the-phone photos are often
5MB each and will make the site slow.

**What the photographs should be:** executive meetings, strategy sessions,
engineers and consultants, project planning, infrastructure, technical
inspections, teams reviewing plans, modern offices. Premium, calm,
realistic. **What they should not be:** handshakes, piles of cash, coins,
stock tickers, trading screens, luxury cars, people pointing at charts.

---

## Step 5 — The colours

All five brand colours are defined once, at the top of `style.css`:

```css
--background:  #09120F;
--surface:     #101B17;
--primary:     #43856E;
--secondary:   #C3A25A;
--foreground:  #F5F2E9;
```

Everything else on the page is derived from these — the text weights, the
hairlines, the washes, the one gradient. There are no hardcoded hex values
in the components. Change a value here and it changes everywhere.

The illustrations in `images/` are the exception: SVG cannot read CSS
variables from the page, so the same hex values appear inside those three
files. If you change the palette, change them there too.

---

## Step 6 — Put it online with GitHub Pages (free)

1. Create a new **public** repository on GitHub, e.g.
   `zone-investments-consulting`. This site belongs in its own repository,
   separate from Zone Real Estate.
2. Upload all these files, keeping `images` as a folder.
3. Go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
5. Live in a minute or two.

### Official domain

The official website URL is `https://investments-consulting.zonegroup-ks.com/`.

1. Keep the included `CNAME` file in the repository root. It contains `investments-consulting.zonegroup-ks.com`.
2. Point the subdomain DNS at GitHub Pages as required by your DNS provider. GitHub’s guide lists the exact records:
   https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
3. Back in **Settings → Pages**, enter `investments-consulting.zonegroup-ks.com` and tick
   **Enforce HTTPS** once it appears.

---

## About the numbers that are not on this site

This is the part worth reading before anyone asks to "make it look more
impressive".

Nowhere on this site does it say how many projects the company has
completed, how much capital it has advised on, what returns it has
achieved, who its clients are, or what they said about it. That is
deliberate, and it is not an oversight to be filled in with round numbers.

For a firm selling investment judgement, an unverifiable claim is worse
than no claim. A visitor who can check one figure and find it soft will
discount everything else on the page, including the parts that are true.

What the site does instead is describe **how the work is done** in enough
detail that a serious reader can judge it: what each service includes, what
the client ends up holding, what gets controlled on a project, what happens
in what order. That is checkable in a first meeting, which is where you
want the conversation to go anyway.

Three specific guards are built in:

- The hero diagram carries a caption saying it shows the approach, not
  financial performance, and does not predict results.
- The project control board has no percentages, no budget figures and no
  completion bars — it names what is kept under control, nothing more.
- The case-studies section is **not published**. Its place is marked with a
  comment in `index.html`, above the footer.

When you have real case studies with client permission, that comment is
where they go: emri i projektit, industria, sfida, shërbimi i ofruar,
qasja, rezultati, kohëzgjatja. Until then, leaving it out is the stronger
position.

The same applies to certifications, partnerships, awards and client logos.
Add them when they are real and verifiable. Not before.

---

## Making updates later

Edit `content.js` or `index.html`, upload to your repository, done. You can
edit directly on GitHub — click the file, click the pencil, edit, commit.
The live site updates within a minute or two.

## Security and privacy

- GitHub Pages serves over HTTPS automatically. Nothing to configure.
- No database, no login, no server code, so the usual ways sites get broken
  into do not apply.
- Nothing about visitors is collected or stored. The consultation form
  composes an email in the visitor's own mail program — the data never
  touches this site, and the visitor sees exactly what is being sent before
  they send it.

## Tuning the motion

All in `style.css`, at the top in `:root`:

- `--settle` — the overshoot curve. Raise the third number (currently
  `1.06`) for a springier feel; set it to `1` to remove the overshoot
  entirely.
- `--draw` — the curve used for anything that draws or sweeps.

**To calm the background down:** find `.ambient__glow--primary` and lower
its `opacity` from `0.22`. To slow it, increase the animation durations on
`drift-a` and `drift-b`.

**To turn the planning grid off:** delete the `<span class="ambient__grid">`
line from `index.html`.

**To change how fast the timeline runs:** in `motion.js`, `initTimeline`
has `var interval = 2600 / steps.length;`. The `2600` matches the rail's
draw duration in `style.css` (`.track__progress`, `2.6s`). Change both or
the milestones will drift out of step with the line.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://investments-consulting.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **`images/en/`** holds the English copies of the illustrations that contain text; the English page swaps them in automatically.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
