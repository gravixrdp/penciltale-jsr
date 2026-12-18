# @penciltale/illustrations

Search 753 free hand-drawn pencil illustrations for websites and apps.
No attribution, transparent PNG/WebP, and the whole set can be recolored
to your brand colors at [penciltale.in](https://penciltale.in/).

![Empty cart illustration](https://penciltale.in/img/empty-states/empty-cart/empty-cart-v2.webp)

## Usage

```ts
import { searchIllustrations } from "@penciltale/illustrations";

const results = await searchIllustrations("empty cart");
console.log(results[0].page);  // detail page: recolor + download
console.log(results[0].image); // exact image URL used on the website
```

## API

- `listIllustrations()` - every illustration with exact page and image URLs
- `searchIllustrations(query, limit?)` - word search over slugs
- `getIllustration(slug)` - one illustration by exact slug

Data is read live from https://penciltale.in/sitemap.xml, so URLs are
always exact. License for the illustrations: https://penciltale.in/license/
