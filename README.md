# Crypto Terminal MVP

## Overview

Crypto Terminal adalah aplikasi dashboard crypto sederhana untuk melihat harga aset, chart historis, watchlist, dan price alert.

Project ini dibuat sebagai technical assessment untuk menunjukkan kemampuan fullstack development, integrasi API, dan clean code structure.

---

## Fitur

- Melihat data market crypto
- Melihat chart harga historis
- Menambah / menghapus watchlist
- Membuat alert harga
- Login sederhana berbasis email
- Auto refresh market data

---

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios
- Recharts

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL

### External API

- CoinGecko API

---

## Cara Menjalankan

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd crypto-terminal
```

### 2. Backend

```bash
cd backend
npm install
```

Buat file `.env`

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/crypto_db
COINGECKO_API_KEY=your_api_key
```

Run migration:

```bash
npx prisma migrate dev
```

Run seed:

```bash
npx prisma db seed
```

Start backend:

```bash
npm run dev
```

### 3. Frontend

```bash
cd frontend
npm install
```

Buat file `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start frontend:

```bash
npm run dev
```

---

## Author

**Aditya Nurmanda Putra**
