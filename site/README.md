# Glowmere — inner pages (branch design)

Branch `pages-redesign`. A separate design branch: `main` and the live glowmere.com theme are untouched.

`site/index.html` is the refined Christmas homepage (12/14) with images moved to `assets/img/` and every glowmere.com link pointed at a redesigned page here:

| Live URL | Branch page |
|---|---|
| /collections/* (women, men, scarves, gifts, all, new-arrivals, cashmere-sweaters, cashmere-beanies, all-gifts) | collection.html?c=… |
| /products/* | product.html?p=… |
| /pages/gifts-her-him · gifts-family · gifts-festive | gifts.html?g=… |
| /pages/about | story.html |
| /pages/touch-care | care.html |
| /blogs/news | journal.html, article.html |
| /pages/gift-card | gift-card.html |
| /pages/contact | contact.html |
| /account · /cart · /search | account.html · bag.html · search.html |
| /policies/* | policy.html?p=… |

Shared look: `assets/css/gm.css`. Header, footer, search, bag drawer and catalogue: `assets/js/gm.js`.

Design idea carried from the homepage — cinema meets oil painting:
- **Film still**: letterboxed hero images whose bars open as they enter, with a slow push-in and a scene timecode.
- **Painting**: a mat and hairline around key images, with a museum placard (No., title, medium) under the product hero and story plates.

Notes
- Copy, prices and colours come from glowmere.com (Dec 2026). The 8 homepage pieces keep the homepage prices (live site differs by $1 on Cello, Hearth, Dawn).
- Pieces without photography in the repo (Wisp, Letter, Paper Plane, June, Step) show a "Photography to come" placard. Colours for Letter, Paper Plane and Step are placeholders.
- Privacy and Terms are structure only; the legal text comes over unchanged from the live policies.
- Checkout, sign-in and forms are front-end only.
