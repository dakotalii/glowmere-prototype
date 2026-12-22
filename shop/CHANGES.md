# Glowmere: from demo to working shop (21 Dec 2026)

## Now connected to the real shop (glowmere.com, Shopify)
All shop traffic goes through one file, `assets/js/store.js`. `ORIGIN` at the top is the only setting.

| Part | What happens |
|---|---|
| Products | 36 products, 309 colour/size variants, with the shop's real variant ids and USD prices of 21 Dec 2026 (`assets/js/catalog.js`) |
| Bag, Buy now, Buy all three | Open Shopify checkout with the exact items; gift wrapping is passed as an order attribute |
| Gift card | Added to the Shopify cart with recipient, message and delivery date. Values are the 12 the shop sells |
| Contact form, newsletter | Posted to Shopify's form endpoint |
| Account | Opens Shopify's customer login; no passwords are typed on this site |
| Search | Results page with every match (it used to show six at most) |

## Fixed before launch
- Phones and tablets had no menu on any page, and the homepage had no bag link.
- Collection toolbar was wider than the phone screen; homepage hero cropped the man's face on phones.
- Shipping and returns contradicted each other (€128 / $198 / €198, 14 / 30 days). Now €198 and 30 days everywhere, as in the shop.
- Removed a placeholder "10% off sets" that checkout would not have honoured, and a placeholder "true to size" claim.
- Merino socks were described as 100% cashmere; classic pieces were described as brushed.
- Selected colour and first photo now match on product pages.
- Added page descriptions, sharing image, icon, product data for search engines, and a 404 page.
- Images cut from 74 MB to about 36 MB; fonts load as files instead of inside the homepage.

## New brand assets (Google Drive, Dec 2026)
- Vector logo, Dark Coffee #4C3729.
- "The Christmas world of Glowmere" uses the snow still lifes.

## Needed from the Glowmere team
1. **Activate a payment provider in Shopify.** Checkout currently says "This store can't accept payments right now". This is true of the live site too.
2. After payments are active, update the "payments are not yet available" lines in the Terms, Privacy policy and FAQ.
3. Prices and stock here are a snapshot. Moving these pages into the Shopify theme makes them live.
4. Send one real test each of the contact form, newsletter and gift card. These were tested up to the point of sending, not submitted to the shop.
5. Real size measurements.
