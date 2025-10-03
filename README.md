# LuxuryShop — Next.js + TypeScript Starter (with sample content)

## Quick start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` (see `.env.example`), then initialize database:
   ```bash
   npx prisma migrate dev --name init
   npm run seed
   ```

3. Run the dev server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

## Notes

- Stripe: add keys to `.env.local` for Checkout and webhooks.
- This project uses SQLite for quick local start. For production, switch to Postgres/MySQL.
