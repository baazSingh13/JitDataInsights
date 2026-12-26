# JDI Lab

The [JitDataInsights Lab Inc. website](https://jitdatainsights.com/) is a static, multi-page site for technical teams, researchers and prospective clients. The company’s services, Harpreet Singh’s academic work and experimental FPGA designs have separate pages.

## Run it locally

With Node 24.15+ in the 24.x series, run the following commands at the repository root.

```sh
npm ci --ignore-scripts
npm run check
npm start
```

Open [the local site](http://127.0.0.1:8765/). The preview server only serves the generated public files on the loopback interface. Run `npm run build` after editing and refresh the page. Restart the server when adding new files. On a machine without npm, `node tools/serve.cjs` still builds and runs the site. Only tests require npm dependencies.

## Update the content

Edit [site/content.cjs](site/content.cjs). Keep IDs unique, lowercase and stable so saved links keep working. The arrays contain plain text. Use the sample entries as templates.

- **Publications** — Add a record to `publications` with an ID, year, topic, title, authors, venue, summary, publisher URL and label. Include a DOI only if assigned. An optional `abstract` URL provides a second route. Filters and structured data update automatically. The first entry supplies the home research link and year. Update its short label in `researchFeature()` in [site/pages.cjs](site/pages.cjs) when changing the featured paper.
- **FPGA IP** — Add an entry to `products` with the model name, short label, state, concise overview, three public processing stages, target platform and use case. The catalogue, homepage comparison and design selector update together. Confirm qualification and licensing status before changing availability.
- **Projects** — Add a `projects` entry with a question, approach, outcome, technology list and high-level flow. Optional `links` are pairs of a public URL and label. Only include results approved for publication. Keep work attributed to its author.
- **Chip design** — The [layout walkthrough](https://jitdatainsights.com/chip-design.html) uses seven WebP exports in `assets/chip/`. The first three `chipFigures` entries cover the KLayout metal layers and the two OpenROAD layouts. Subsequent entries drive the interactive walkthrough of the smaller demo. The separate `layoutGallery` collection contains four additional views with captions based on visible geometry. Its first entry is the overview. Each `focus` pair sets the initial zoom centre as fractions of the image width and height. The controller uses a smaller preview until enlarged. Keep the design databases, mask files and source netlists private.
- **Technologies** — Edit `pillars` to update the homepage, technology sections and organization metadata together. The four pillars are Neurotechnology, Neuromorphic Computing, Hardware Acceleration, and ASIC & Physical Design Research. Keep embedded AI and data workflows in `supportingAreas`. Use `neuronRule` for the shared model description.
- **Services** — Each service ID selects an inquiry category. Set `project` to a published case study ID and `example` to its link label. The project uses `action` for its return link to the inquiry form. A `summary` also features that service on the homepage. The `asic` topic clears and disables the FPGA selector. Test both the initial selection and switching topics.
- **Company and profiles** — Update `company` and the leadership and about sections in [site/pages.cjs](site/pages.cjs). Keep the legal name, role, biography, image and professional profile consistent.
- **New pages** — Register the title and description in `pages`, export a template under the matching key in `site/pages.cjs` and link it from [site/components.cjs](site/components.cjs). Add any new public assets to the explicit list in [tools/build.cjs](tools/build.cjs).

## Build, test and publish

`npm run check` checks JavaScript, regenerates `dist/` and runs the offline DOM tests. The tests check internal destinations, semantics, publication metadata, the search and filter controls, mobile navigation, reduced motion, the neuron simulation, inquiry options, email routing and the build boundary. They do not send messages.

The [GitHub Pages workflow](.github/workflows/static.yml) publishes only `dist/` when `main` changes. The generated HTML, sitemap and robots file are build outputs. Do not hand-edit them. GitHub Pages serves the site at the root of `https://jitdatainsights.com/`. Keep the trailing slash in `company.base` for canonical URLs, the sitemap, the error page and the form redirect. Manage the custom domain in the repository’s Pages settings.

Check technical claims against public project records or published research before pushing. Keep board tests, simulated circuits and academic publications distinct. Label concept illustrations and leave out unconfirmed release plans. After deployment, inspect the [Actions run](https://github.com/baazSingh13/JitDataInsights/actions) and verify the public site. To restore a previous release, revert the corresponding commit and let Pages deploy the revert.

## Contact handling

`contact@jitdatainsights.com` is the public address for direct mail, the footer, structured data and form submissions. Porkbun forwards incoming mail to the owner's inbox. Manage that destination in Porkbun under **Email Hosting and Forwarding → Current Forwards**. A change of destination there does not require a website release. Replies use the receiving account's address unless outbound mail is configured separately.

The form posts over HTTPS to FormSubmit using the public address in `company.email`. Visitor email supplies the reply address. Native field validation, a honeypot, the provider’s default spam challenge and the absolute `thanks.html` redirect are retained. The form also works without JavaScript. Query parameters can only select an existing inquiry category or design.

If the destination address or origin changes, follow the [provider’s setup instructions](https://formsubmit.co/) and confirm delivery with an authorized test. Do not include passwords, API keys or customer data in the site. See [SECURITY.md](SECURITY.md) for reporting and operational guidance. [REVIEW.md](REVIEW.md) documents earlier releases.

## Design and rights

The shared header and footer use the outlined JDI Lab logos in `assets/jdi-lab.svg` and `assets/jdi-corporate.svg`. The main heading and footer use the lines of `company.tagline`. The small favicon omits the initials for legibility. The Apple icon and the 512px organization logo use the full symbol.

The public pages share a 1200 × 630 PNG at `assets/jdi-lab-preview.png` with individual page titles and descriptions. Use a fresh image filename for a new social card to avoid stale previews. Keep the public `assets/jdi-email.png` URL stable for business signatures. Do not publish the signature editor or the private kit.

The site uses locally hosted Space Grotesk, Inter and IBM Plex Mono with their license files in [assets/fonts](assets/fonts). The original leadership portraits are preserved in the repository and delivered as compressed WebP files. The brain, processor and neuron images are original conceptual illustrations. The interactive voltage plot is a simplified model using arbitrary units. The chip-design page shows Harpreet Singh’s routed Sky130 layouts. Its examples describe post-route simulation.

Copyright JitDataInsights Lab Inc. This website grants no license to the underlying accelerator designs. Keep private designs, unpublished research, customer materials, model weights and credentials out of the repository and build.
