# Wilzy · Home and Learn prototype

Live, clickable prototypes built from `ui-kit/` in the Wilzy design team repo. Sample data only.

**Home** (`index.html`): before KYC, KYC done with no top up, and funded, each in Light and Teal. Direct links: add `#light-1`, `#light-2`, `#light-3`, `#teal-1`, `#teal-2` or `#teal-3` to the address. "View All" in Bytes opens the Learn prototype with the Meet Bytes sheet; tapping a short video opens its Byte page.

**Learn and Bytes** (`learn.html`, draft): Learn landing, Meet Bytes, the Bytes grid, the Categories sheet and a category page, each in Light and Dark, and the Byte page (one short video open: tap to pause, drag to seek, like, save, share). Each page shows its loading skeleton for a moment when it opens; add `-loading` to a landing, grid or category link to hold it (e.g. `#bytes-3-grid-dark-loading`). Direct links: `learn.html#learn-landing-light`, `#learn-landing-dark`, `#bytes-3-grid-light`, `#bytes-categories-sheet-dark`, `#bytes-category-light` and more (the side panel lists every state).
