# OpenTentacle Labels

![OTL: G-txt+G-code+A-img](badges/svg/compound/otl-labels.svg)

**A standardized, open-source labeling system for AI-generated and AI-assisted content.**

Audiences deserve clear signals about how content was made. OpenTentacle Labels gives creators a simple, consistent way to declare AI involvement — from fully human to fully autonomous — across text, images, video, audio, and code.

---

## Quick start

### 1. Pick your label

```
OTL:<level>-<type>
```

| Level | Seal | Strip | Meaning |
|---|---|---|---|
| `H` · Human | ![OTL: Human](badges/svg/seal/H-txt.svg) | ![OTL: Human](badges/svg/strip/H-txt.svg) | No AI used |
| `A` · Assisted | ![OTL: Assisted](badges/svg/seal/A-txt.svg) | ![OTL: Assisted](badges/svg/strip/A-txt.svg) | AI for mechanical tasks (spell-check, upscaling, autocomplete) |
| `C` · Collaborative | ![OTL: Collaborative](badges/svg/seal/C-txt.svg) | ![OTL: Collaborative](badges/svg/strip/C-txt.svg) | AI contributed substantially; human directed and edited |
| `G` · Generated | ![OTL: Generated](badges/svg/seal/G-txt.svg) | ![OTL: Generated](badges/svg/strip/G-txt.svg) | AI produced the core output; human curated or lightly edited |
| `X` · Autonomous | ![OTL: Autonomous](badges/svg/seal/X-txt.svg) | ![OTL: Autonomous](badges/svg/strip/X-txt.svg) | Fully AI-generated, minimal human review |

Content types: `txt` · `img` · `vid` · `aud` · `code` · `mix`

**Examples:** `OTL:H-txt` · `OTL:C-txt` · `OTL:G-img` · `OTL:A-aud`

### 2. Add a badge to your content

Two styles — pick what fits your context:

**Seal** — audience-facing (articles, video thumbnails, album art):
```markdown
![OTL: Collaborative Text](https://labels.opententacle.com/badges/svg/seal/C-txt.svg)
```

**Strip** — shows the Human→AI spectrum (article footers, sidebars):
```markdown
![OTL: Collaborative Text](https://labels.opententacle.com/badges/svg/strip/C-txt.svg)
```

Use the [validator](https://labels.opententacle.com/validate/) to preview both styles for your specific label.

### 3. Add machine-readable metadata

```html
<meta name="otl:version" content="1" />
<!-- single type -->
<meta name="otl:label" content="OTL:C-txt" />
<!-- compound (multimedia) -->
<meta name="otl:label" content="OTL:H-txt+G-img+C-vid" />
```

---

## Compound labels

Multimedia content often has different AI involvement per component. Use `+` to express it in a single label — rendered as one compact compound strip where each row shows a content type and its position on the Human→AI spectrum.

| Example | Label | Badge |
|---|---|---|
| Article | `OTL:H-txt+G-img` | ![OTL compound: article](badges/svg/compound/article.svg) |
| Video | `OTL:H-vid+C-txt+G-img+A-aud` | ![OTL compound: video](badges/svg/compound/video.svg) |
| Podcast | `OTL:H-aud+A-txt` | ![OTL compound: podcast](badges/svg/compound/podcast.svg) |
| Dev blog | `OTL:C-code+H-txt+G-img` | ![OTL compound: codepost](badges/svg/compound/codepost.svg) |
| Social post | `OTL:C-txt+G-img` | ![OTL compound: social](badges/svg/compound/social.svg) |

Use the [validator](https://labels.opententacle.com/validate/) to build and preview your own compound label.

Use space-separated labels only when labeling independent pieces of content on the same page, not components of the same piece.

---

## Repository contents

```
opententacle-labels/
├── SPEC.md                  # Human-readable specification
├── spec/
│   ├── taxonomy.md          # Full taxonomy with edge cases
│   └── schema.json          # JSON Schema for programmatic use
├── badges/
│   ├── svg/seal/            # Seal badges — 30 combinations
│   ├── svg/strip/           # Strip badges — 30 combinations
│   ├── svg/compound/        # Pre-built compound strip examples
│   ├── generate.py          # Badge generator script
│   └── README.md
├── metadata/
│   ├── html-meta.md         # <meta> tag integration
│   ├── opengraph.md         # Open Graph integration
│   └── schema-org.md        # Schema.org / JSON-LD integration
└── examples/
    ├── blog-post.html       # Full HTML example
    └── README.md
```

---

## Why this exists

AI tools are now deeply embedded in content creation workflows. Existing disclosure norms are inconsistent, voluntary, and human-language-only — making automated parsing impossible. OpenTentacle Labels provides:

- **A clear taxonomy** that maps to real-world workflows
- **Visual badges** readable by humans at a glance
- **Machine-readable formats** (meta tags, JSON Schema, JSON-LD) for aggregators, search engines, and platforms
- **A permissive license** (CC0) — use it anywhere, no attribution required

---

## Contributing

Contributions welcome. See [SPEC.md](SPEC.md) for the current spec. Open an issue to propose taxonomy changes or new content types before submitting a PR.

---

## License

[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) — public domain. No attribution required.
