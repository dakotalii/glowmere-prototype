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
- All page copy, product names, prices, colours, sizes and descriptions are the live glowmere.com content (read 15 Dec 2026); only the layout and visual language are redesigned.
- Pieces without photography in this repo show a plain name tile; the live product photos can be dropped into `assets/img/` and mapped in `assets/js/catalog.js`.
- `/collections/scarves` and `/collections/gifts` return 404 on the live site; here they show scarves/shawls and the gift collection.
- Checkout, sign-in and forms are front-end only.
