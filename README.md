# OneForAll — MERN starter project

A React + Vite frontend and Express + MongoDB API inspired by the supplied OneForAll website screenshots. Includes a responsive landing page, searchable product catalog, category filters, cart state, savings calculator, FAQ accordion, bulk enquiry form, newsletter signup, order creation, admin login endpoint, and protected product/order/lead API routes.

> This is a starter implementation, not a finished production commerce platform. Product images and sample prices are illustrative; replace them with your own approved assets and current rates. Checkout currently supports cash-on-delivery only. Do not take real payments until a payment provider, order notifications, and production security review are added.

## Requirements
- Node.js 20 LTS or newer
- MongoDB Community Server running locally, OR a MongoDB Atlas connection string
- VS Code (recommended)

## 1. Set up MongoDB

**Local database:** install MongoDB Community Server and ensure its service is running. The default connection in `.env.example` is `mongodb://127.0.0.1:27017/oneforall`.

**MongoDB Atlas:** create a cluster, create a database user, allow your development IP in Network Access, and copy the Node.js connection string. Put it in `server/.env` as `MONGODB_URI`. Never commit `.env` or share database credentials.

## 2. Configure backend

From this folder:

```bash
cd server
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` if `cp` is unavailable. Edit `server/.env` and set `MONGODB_URI`, a long random `JWT_SECRET`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD`.

Install dependencies and seed demo products:

```bash
npm install
npm run seed
npm run dev
```

API should run at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

## 3. Configure frontend

Open a second terminal at the project root:

```bash
cd client
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The UI can run in preview mode with sample data even if the API is offline. With the backend running, the product catalog loads from MongoDB and forms/orders save through the API.

Optional: create `client/.env` with `VITE_API_URL=http://localhost:5000/api` if your API runs elsewhere.

## 4. API overview

| Method | Endpoint | Purpose | Auth |
|---|---|---|---|
| GET | `/api/health` | Health check | No |
| GET | `/api/products` | List/search/filter products | No |
| GET | `/api/products/:id` | Product details | No |
| POST | `/api/products` | Create product | Admin bearer token |
| PUT | `/api/products/:id` | Update product | Admin bearer token |
| DELETE | `/api/products/:id` | Delete product | Admin bearer token |
| POST | `/api/orders` | Place a COD order | No (demo) |
| GET | `/api/orders` | List orders | Admin bearer token |
| PATCH | `/api/orders/:id/status` | Update order status | Admin bearer token |
| POST | `/api/leads/bulk` | Save housing-society enquiry | No |
| POST | `/api/leads/newsletter` | Subscribe email | No |
| GET | `/api/leads` | List leads | Admin bearer token |
| POST | `/api/admin/login` | Admin sign-in | No |

## 5. Test it

1. Run MongoDB, seed products, and start the backend.
2. Start the frontend in another terminal.
3. Search products and filter by category; add items to cart.
4. Place a test cash-on-delivery order with a 10-digit phone number.
5. Submit the society quote form and newsletter form.
6. Sign in through Admin using the credentials in `server/.env`. Protected API endpoints require `Authorization: Bearer <token>`.

## 6. Recommended next steps before production

- Build a real admin dashboard for product CRUD, order status and lead review.
- Add customer accounts, address management, and server-side cart persistence.
- Replace prompt-based checkout with a proper checkout form and clear validation.
- Add payment integration (for example, Razorpay) only after server-side signature verification and webhook handling.
- Add email/SMS order notifications, delivery slots, refunds, audit logs, image uploads, backups, and tests.
- Harden admin authentication with rate limiting on login, password hashing for stored user accounts, role management, CSRF strategy if cookies are used, and stricter CORS.
- Use HTTPS, production secrets, MongoDB backups, monitoring, and a security review.

## Source-code export from Emergent

Emergent's official help says projects on eligible paid plans can use **Save → Save to GitHub**; it also mentions copying code from its VS Code view. The exact controls may vary by plan/workspace. If you export the existing code, back it up before replacing files, inspect its package scripts and environment variables, and never commit secrets.
