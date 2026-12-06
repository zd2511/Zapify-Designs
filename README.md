# Zapify Designs website

A static, GitHub Pages-compatible redesign of the supplied Zapify Designs website.

## Publish

Upload the contents of this folder to the repository root (or replace the existing site files), then publish the repository from GitHub Pages. There is no npm install, build command, bundler or server-side runtime.

For GitHub Pages, upload the **contents** of this folder to the publishing source root (not the enclosing folder). GitHub Pages does not process `.htaccess`; redirects and server rewrite rules must be configured elsewhere or implemented with static pages. Keep `CNAME` at the publishing root when using the custom domain.

## Technology

- HTML5 for the page structure
- CSS3 for the responsive design, motion, depth and 3D pointer interactions
- Vanilla JavaScript for navigation, reveal effects, subtle parallax, pointer-responsive card depth, form-to-WhatsApp behaviour and blog filtering
- JSON-compatible JavaScript content objects for the demo blog articles
- PNG brand asset retained from the supplied project

## Main pages

- `index.html`
- `what-we-do.html`
- `pricing.html`
- `process.html` (client brief, development, approval, payment and launch workflow)
- `portfolio.html`
- `about.html`
- `contact.html`
- `demos/zapify-blogs/index.html` (independent editorial website demonstration)

## Notes

- The original Zapify logo asset is retained.
- The original purple, plum, mauve, orchid and blush palette is retained.
- The homepage hero, original logo and fixed bottom navigation are preserved.
- The process page explains the client journey, payment/approval stages and Visual Studio Code development workflow.
- Pricing now separates once-off website packages from monthly hosting, email and troubleshooting services, with the R170/month package highlighted.
- The home hero continues to use the original logo-led visual, with a refined background.
- The previous client work section is separate from the demonstration website section.
- Social media marketing has been removed from the services and pricing pages. Graphic design of individual social post artwork remains listed as a design deliverable.
- The website is static. The contact form prepares a WhatsApp message and does not store submissions.
- The `partials` folder contains the shared header and footer fragments for future maintenance. The current pages keep the shared navigation and footer in their HTML so the core links remain visible to search engines and work without JavaScript.
- The portfolio includes links to the existing client sites supplied in the original website.


## Portfolio demo additions
- Project demos are integrated locally under `demos/` (Little Froggy, Silly Project and Petal Pixel Studio).
- Demo websites include Zapifyily Shops (shop admin concept) and Zapify Menu (Cape Town restaurant concept).
- Previous work includes live previews for Grief & Grace and Glam by Riekie.
- Zapifyily Shops admin demo password: `demo`. Demo records are stored in browser local storage; no live payments, orders or booking backend is connected.


### Meyerton Plumbing Co.
A photographic plumbing services landing-page concept for Meyerton, with copper pipe imagery, service cards and contact actions. Open `demos/meyerton-plumbing/index.html`. The phone number and email are fictional demo contact details.
