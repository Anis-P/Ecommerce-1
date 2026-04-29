# Glossary — Organic Grocery eCommerce Website

A complete static eCommerce website built with HTML, CSS, and vanilla JavaScript.
All prices in INR (₹). Cart is fully functional via `localStorage`.

## Pages
- `index.html` — Home (hero, banners, categories, product grids, testimonials, newsletter)
- `shop.html` — Product listing with filters (category, price, rating) and sort
- `product.html` — Single product detail (auto-loads via `?id=`)
- `cart.html` — Shopping cart (qty update, remove, totals)
- `checkout.html` — Billing form + order placement
- `about.html` — Story, mission, vision, team
- `contact.html` — Contact form, address, map, download link

## How to run
Open `index.html` in any browser. No build step needed.
For best results (so the contact form fetch works), serve with a local server:

```
python3 -m http.server 8080
```

Then visit http://localhost:8080/

## Contact form setup (one-time, ~2 minutes)
The contact form is configured to email submissions to **anisgamer226@gmail.com**
via the free [Web3Forms](https://web3forms.com) service (no signup of users, no backend needed).

1. Go to https://web3forms.com → "Create Access Key"
2. Enter email: **anisgamer226@gmail.com**
3. Copy the access key sent to that email
4. Open `contact.html` and replace `YOUR_ACCESS_KEY_HERE` with your key
5. Done — submissions will arrive in your Gmail inbox

## Folder structure
```
glossary-website/
├─ index.html, shop.html, product.html, cart.html,
│  checkout.html, about.html, contact.html
├─ css/style.css
├─ js/data.js        (product catalog)
├─ js/main.js        (cart logic + helpers)
├─ js/partials.js    (shared header/footer)
└─ assets/images/    (all product/banner images)
```

## Customization
- **Products:** edit `js/data.js` to add/remove items
- **Branding:** colors are CSS variables at the top of `css/style.css`
- **Contact email:** change the recipient in your Web3Forms dashboard

---

Designed & Developed by **Besto Solutions**
