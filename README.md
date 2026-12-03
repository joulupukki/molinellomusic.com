# MolinelloMusic.com

## Product availability (Chester and future products)

Stock status, price, Stripe link, and next-batch date for each product live in
**`src/data/availability.ts`**. Edit the product's entry, commit, and push; the
deploy workflow rebuilds the site.

| Field | What it does |
| :-- | :-- |
| `status` | `'in_stock'` shows **Buy now**. `'sold_out'` shows a disabled **Sold out** button, "Next batch: …", and the email signup. |
| `quantity_available` | Optional. Shows "In stock: N". Setting it to `0` shows Sold out regardless of `status`. Remove the line to show "In stock and ready to ship". |
| `next_batch` | Free text, e.g. `'January 2027'`. Shown when sold out. |
| `payment_link` | Stripe Payment Link URL. |
| `price` | Whole dollars. Also feeds the page's structured data. |
| `waitlist_kit_form_id` | Kit form that the "Notify me" signup posts to. |

### Limit oversell in Stripe

The site doesn't count inventory, so cap orders on the Payment Link each time you
restock: Stripe Dashboard → Payment Links → the product's link → Edit → Advanced
options → **Limit the number of payments** → set it to the number of mics ready.
Stripe deactivates the link once that many people have paid. When you restock,
raise the limit or reactivate the link, and update `quantity_available` here.

### Waitlist signups (Kit)

The "Notify me" form posts to Kit form `9489020` through Kit's public form
endpoint, so there's no API key in the repo. To email only the Chester waitlist,
filter subscribers by that form in Kit, or tag them: in Kit, create a
Visual Automation or Rule with **Trigger: subscribes to form (Chester)** →
**Action: add tag "Chester waitlist"**.

### Media files (static.molinellomusic.com)

Large audio files (Chester sound samples) are served from
`https://static.molinellomusic.com/chester/`, not from this repo. That's the S3
bucket `static.molinellomusic.com` (AWS profile `musipal-admin`) behind
CloudFront distribution `E2J388652WHG5Y`, which also serves the Basin & Grange
album downloads.

Upload or replace a file with the download header set, so the site's download
buttons save it instead of opening it:

```sh
f=01-Chester-v2-Pizzicato.wav   # for .mp3, use --content-type audio/mpeg
aws s3 cp "$f" "s3://static.molinellomusic.com/chester/$f" --profile musipal-admin \
  --content-type audio/wav \
  --content-disposition "attachment; filename=\"$f\"" \
  --cache-control "public, max-age=86400"
```

CloudFront caches files for up to a day. When you replace a file under the
same name, clear the cache so the new one shows right away:

```sh
aws cloudfront create-invalidation --profile musipal-admin \
  --distribution-id E2J388652WHG5Y --paths "/chester/*"
```

The list of clips (titles, lengths, file names) is in
`src/data/chester-samples.ts`. File sizes on the page come from the server at
build time.

---

# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
