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
