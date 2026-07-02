# Memoria Blooms — E-commerce Website

A full e-commerce website for **Memoria Blooms**, an artificial flower bouquet shop.
Built with **Next.js**, **MongoDB**, and **Cloudinary**.

---

## ✨ What's included

**Customer-facing site**
- Home page with hero banner, featured bouquets, and review highlights (colors match your logo: blush `#FFF6F3` background, dusty rose `#D88A8A` accents)
- Shop page with category filters
- Product detail pages with photo gallery
- **Offers page** — admin-managed promotional offers with image, description and a highlighted offer price (with optional struck-through original price and "valid till" date)
- **About Us page** with your brand story, values and a call to action
- Cart + Checkout with **Cash on Delivery** or **Online Payment via UPI/QR code**
- Every order gets a unique **Order ID** (e.g. `MB-7K2P9X`) and a public **Track Order** page
- Customer **Reviews** — visitors can submit a review, but it only appears publicly after admin approval
- **Contact page** with phone, Instagram and email, plus a message form (Name, WhatsApp number, Product interest, Message)
- Fully **mobile responsive** — header collapses into a hamburger menu, all grids and forms adapt down to small phone screens

**Admin dashboard (password protected, only you can access)**
- `/admin/login` — secure login (username + password stored hashed in MongoDB)
- Dashboard overview with quick stats
- **Products** — create/edit/delete bouquets, upload photos directly to Cloudinary, set price, stock, category, featured flag
- **Offers** — create/edit/delete promotional offers: title, highlight tag, offer price, original price, description, image (uploaded to Cloudinary), valid-till date, and show/hide toggle
- **Orders** — view full customer + order details, update order status and payment status
- **Reviews** — approve or reject customer reviews before they go live
- **Messages** — view every contact-form enquiry, with a direct WhatsApp link
- **Settings** — edit contact details, hero text, upload your payment QR code, and **change the admin username/password**

Everything is stored in **MongoDB**, and every image (products, offers, QR code) is uploaded to **Cloudinary**.

---

## 1. Prerequisites

- [Node.js](https://nodejs.org) 18 or newer
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster (or any MongoDB connection string)
- A free [Cloudinary](https://cloudinary.com/users/register/free) account

---

## 2. Setup

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.example .env.local
```

Open `.env.local` and fill in:

```
MONGODB_URI=...                 # from MongoDB Atlas → Connect → Drivers
CLOUDINARY_CLOUD_NAME=...        # from Cloudinary dashboard
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
JWT_SECRET=...                   # any long random string
DEFAULT_ADMIN_USERNAME=admin
DEFAULT_ADMIN_PASSWORD=ChangeMe123!
```

**Where to find your MongoDB URI:** Atlas → Database → Connect → "Drivers" → copy the connection string, replace `<password>` with your database user's password.

**Where to find Cloudinary keys:** Cloudinary Dashboard → "Product Environment Credentials" section shows Cloud Name, API Key and API Secret.

```bash
# 3. Create your first admin account + default settings
npm run seed
```

This prints your admin username/password — it's whatever you set in `.env.local` (`DEFAULT_ADMIN_USERNAME` / `DEFAULT_ADMIN_PASSWORD`).

```bash
# 4. Run the site
npm run dev
```

Visit:
- **Customer site:** http://localhost:3000
- **Admin login:** http://localhost:3000/admin/login

> ⚠️ **Important:** Log in to `/admin/login` right after setup and go to **Settings → Admin Login Credentials** to change the default password to something only you know.

---

## 3. Adding your products

1. Log in to `/admin/login`
2. Go to **Products → Add Product**
3. Fill in name, price, category, description
4. Upload one or more photos — these upload straight to your Cloudinary account
5. Tick "Featured on homepage" for your best sellers
6. Save — it instantly appears on the live shop

## 4. Setting up online payments

1. Generate your UPI/bank QR code (from Google Pay, PhonePe, Paytm, or your bank app — "Receive Money" / "My QR Code")
2. Go to **Admin → Settings**, upload that QR code image
3. When customers choose "Online Payment" at checkout, your QR code is shown automatically
4. Orders paid this way show as **"awaiting verification"** in the Orders page until you confirm payment was received, then you can mark it **Paid**

## 5. Adding offers

1. Log in to `/admin/login`
2. Go to **Offers → Add Offer**
3. Fill in a title (e.g. "Festive Bouquet Sale"), an optional highlight tag (e.g. "Flat 20% Off"), an offer price, and optionally an original price (it will show struck through next to the offer price)
4. Upload an image and write a short description
5. Tick "Visible to customers" and save — it instantly appears on the public **Offers** page, and the latest active offer also shows as a banner across the top of your homepage

## 6. How order tracking works

- After checkout, the customer receives a unique Order ID like `MB-7K2P9X`
- They (or anyone with that ID) can check status anytime at `/track-order`
- You manage the actual status (Placed → Confirmed → Packed → Shipped → Delivered) from **Admin → Orders**

## 7. Reviews moderation

- Anyone can submit a review from the **Reviews** page
- New reviews are hidden from the public until you approve them in **Admin → Reviews**
- You can unapprove or delete a review anytime

---

## 8. Deploying online (so customers can actually visit it)

The easiest option is **[Vercel](https://vercel.com)** (made by the creators of Next.js, free tier available):

1. Push this project to a GitHub repository
2. Go to vercel.com → "Add New Project" → import your repo
3. In "Environment Variables", add the same values from your `.env.local` (`MONGODB_URI`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `JWT_SECRET`, `DEFAULT_ADMIN_USERNAME`, `DEFAULT_ADMIN_PASSWORD`)
4. Deploy
5. After the first deploy, run `npm run seed` once locally pointed at the same `MONGODB_URI` to create your admin account in the live database (or temporarily add a one-off script run via Vercel CLI)

Your MongoDB Atlas cluster must allow connections from anywhere (Atlas → Network Access → Add IP → "Allow access from anywhere") since Vercel's servers use dynamic IPs.

---

## 9. Project structure

```
pages/              All routes (customer + admin pages, API routes in pages/api)
components/         Shared UI — Header, Footer, ProductCard, AdminLayout, etc.
context/            React Context for Cart (localStorage) and Site Settings
models/             Mongoose schemas — Product, Offer, Order, Review, Message, Admin, SiteSettings
lib/                MongoDB connection, Cloudinary config, admin auth/JWT helpers
middleware.js       Protects every /admin/* route — redirects to /admin/login if not signed in
scripts/seedAdmin.js  One-time script to create your first admin account
styles/globals.css  Brand colors and shared styling (blush background, dusty rose accents)
```

---

## 10. Notes

- Cart contents are stored in the visitor's browser (localStorage) — nothing is saved to the database until they place an order.
- Admin sessions last 7 days and are stored in a secure, HTTP-only cookie — they can't be read or tampered with from the browser console.
- All admin API routes check the session server-side, so the admin section can't be accessed by guessing URLs.
