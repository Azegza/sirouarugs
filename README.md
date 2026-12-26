# Siroua Rugs

A site that shows handmade rugs from the Taznakht area and collects enquiries for a local store.
There is no cart and no payment: the store agrees the price, payment and delivery with each customer.

## Run it

Needs Node.js 22.13 or newer.

```sh
npm install
cp .env.example .env   # then set ADMIN_PASSWORD
npm run seed           # optional: example rugs and an article, marked as examples
npm run dev
```

The site is at http://localhost:3000 and the private page at http://localhost:3000/admin.

| Command | What it does |
| --- | --- |
| `npm test` | Tests the pages, enquiries, admin and photo uploads |
| `npm run lint` | Checks types |
| `npm run build` then `npm start` | Builds and runs the live version |
| `npm run seed -- clear` | Removes everything still marked as an example |

## Private page (`/admin`)

- **Enquiries**: messages from the form, with a status for each. WhatsApp messages arrive in WhatsApp, so only presses of the button are counted here.
- **Rugs** and **Articles**: text in English, French and German. English is required and is shown where a translation is missing.
- **Store details**: WhatsApp number, contact details, "About us" and prices per m² for the custom size estimate. Empty details are not shown on the site.

## Put it online

The database and uploaded photos live in one folder, `DATA_DIR` (default `./data`). The host must keep
that folder between restarts, and you should back it up. Hosts that only offer temporary storage, such as
a plain Cloud Run service, would lose rugs and enquiries.

Set the values in `.env.example`, especially `ADMIN_PASSWORD`, `SITE_URL` and, behind a host's proxy,
`TRUST_PROXY=1`. Add `SMTP_URL` and `MAIL_FROM` to also receive each enquiry by email. Run one copy of the server.

## Code

- `server/`: Express app, SQLite storage, input checks, admin sessions, email
- `src/pages`, `src/components`: public pages, rendered on the server and then in the browser
- `src/i18n.ts`: all site text in three languages; `src/seo.ts`: titles and data for search engines
- `src/admin`: the private page
