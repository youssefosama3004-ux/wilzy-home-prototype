# Wilzy · Home and Learn prototype

Live, clickable prototypes built from `ui-kit/` in the Wilzy design team repo. Sample data only.

**Home** (`index.html`, 17 Dec 2026): the 3 approved states. Before KYC (light), KYC done with no top up (light), and Funded (teal: Home turns teal at the first top-up). Direct links: add `#home-before-kyc`, `#home-kyc-done-no-top-up` or `#home-funded` to the address; the old `#light-1..3` and `#teal-1..3` links still open the nearest state. "Complete onboarding" opens the second state and "Top up" opens Funded. "View All" in Bytes opens the Learn prototype with the Meet Bytes sheet; tapping a short video opens its Byte page.

**Plan** (`plan.html`, 17 Dec 2026): the Saving tanks journey from the Plan empty state (Figma 1455:43273): Start a Tank, choose goal or Free Tank, amount, name, date or monthly amount (keypad sheets, error when monthly is above the target), preview, tank ready, payment. The Plan tab on Home and Learn opens it; `?flow` keeps it panel-free.

**Share link** (17 Dec 2026): `?flow` (for example `https://youssefosama3004-ux.github.io/wilzy-home-prototype/?flow`) is Home and Learn as one app, with no control panels: Home moves through its own buttons (Complete onboarding, Top up), Learn stays Light on the 3 grid, and the tabs move between the two. Categories open from the filter icon (and, on a category page, from its chip with the chevron): on All, each main category is a title with its subcategories under it; on a category page, only its own.

**One flow** (17 Dec 2026): every Home state and every Learn page opens on its loading skeleton for a moment. Add `-loading` to a Home link to hold it (e.g. `#home-funded-loading`). The Learn tab on Home opens Learn in light; the Home tab on Learn returns to the Home state you came from.

**Side-scrolling rows** (band chips, product cards, investments, saving goals, Bytes, ads): swipe on a phone; on a computer, drag them with the mouse, swipe sideways on a trackpad, or hold Shift and use the mouse wheel.

**Learn and Bytes** (`learn.html`, draft): Learn landing, Meet Bytes, the Bytes grid, the Categories sheet and a category page, each in Light and Dark, and the Byte page (one short video open: tap to pause, drag to seek, like, save, share). Each page shows its loading skeleton for a moment when it opens; add `-loading` to a landing, grid or category link to hold it (e.g. `#bytes-3-grid-dark-loading`). Direct links: `learn.html#learn-landing-light`, `#learn-landing-dark`, `#bytes-3-grid-light`, `#bytes-categories-sheet-dark`, `#bytes-category-light` and more (the side panel lists every state). Light only: `learn.html?theme=light` is the light flow alone, 3 grid, with no control panel: click through it like the app.
