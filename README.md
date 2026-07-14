# V B Group Website — MERN Starter

Full-stack starter codebase for the V B Technologies Group website.

- **MongoDB** — stores enquiries (contact form) and training tracks (editable curriculum)
- **Express** — REST API (`/api/enquiries`, `/api/tracks`)
- **React** (Vite) — the website, componentised from the original design
- **Node.js** — runtime for the API server

```
vb-group-mern/
├── server/                     # Express + Mongoose API
│   ├── server.js               # App entry — CORS, JSON, routes, error handling
│   ├── config/db.js            # MongoDB connection
│   ├── models/
│   │   ├── Enquiry.js          # Contact-form submissions (with status workflow)
│   │   └── TrainingTrack.js    # Editable training curriculum
│   ├── controllers/            # Request handlers
│   ├── routes/                 # /api/enquiries, /api/tracks
│   ├── middleware/             # 404 + error handler
│   └── seed/seedTracks.js      # Seeds the 6 training tracks into MongoDB
│
└── client/                     # React (Vite)
    ├── index.html              # Fonts + root
    └── src/
        ├── App.jsx             # Page composition
        ├── api/client.js       # Fetch wrapper for the API
        ├── data/content.js     # Site copy (businesses, cards, fallback tracks)
        ├── styles/global.css   # The full design system
        └── components/
            ├── Header.jsx
            ├── Hero.jsx        # Headline + signature schematic SVG
            ├── DivisionIndex.jsx
            ├── About.jsx       # Group story + org-structure chart
            ├── DivisionSection.jsx   # Generic, data-driven business section
            ├── TrainingSection.jsx   # Fetches tracks from /api/tracks
            ├── WhySection.jsx
            ├── ContactSection.jsx    # Form → POST /api/enquiries
            ├── Footer.jsx
            ├── Reveal.jsx      # Scroll-reveal wrapper (IntersectionObserver)
            └── Icons.jsx       # Inline SVG icon set
```

## Getting started

### Prerequisites
- Node.js 18+
- MongoDB — either local (`mongodb://127.0.0.1:27017`) or a free
  [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

### 1. Start the API

```bash
cd server
cp .env.example .env        # then edit MONGO_URI if needed
npm install
npm run seed                # loads the 6 training tracks into MongoDB
npm run dev                 # API on http://localhost:5000
```

### 2. Start the client

```bash
cd client
npm install
npm run dev                 # site on http://localhost:5173
```

Vite proxies `/api/*` to `http://localhost:5000` in development (see
`client/vite.config.js`), so no CORS configuration is needed locally.

## API reference

| Method | Endpoint                    | Purpose                                   |
|--------|-----------------------------|-------------------------------------------|
| GET    | `/api/health`               | Health check                               |
| POST   | `/api/enquiries`            | Submit contact form (rate-limited)         |
| GET    | `/api/enquiries`            | List enquiries — **add auth before prod**  |
| PATCH  | `/api/enquiries/:id/status` | Update enquiry status — **add auth**       |
| GET    | `/api/tracks`               | Training tracks (powers Training section)  |

### Example enquiry payload

```json
POST /api/enquiries
{
  "name": "Priya S",
  "organisation": "ABC Engineering College",
  "email": "priya@example.com",
  "phone": "+91 9XXXXXXXXX",
  "business": "training-placement",
  "message": "We'd like a campus training programme for our final-year CSE batch."
}
```

`business` must be one of: `construction-pmc`, `ai-it`, `training-placement`,
`healthcare-sms`, `unsure`.

## Design decisions worth knowing

- **Content lives in data, not JSX.** `client/src/data/content.js` holds all
  business copy; `DivisionSection.jsx` renders any business from that data.
  Adding a fifth business is a data change, not a new component.
- **Training tracks come from MongoDB** via `/api/tracks`, with a static
  fallback if the API is unreachable — so the curriculum can be updated in the
  database without redeploying the site.
- **The enquiry form is real.** It validates, POSTs to the API, is rate-limited
  server-side (10 per IP / 15 min), and stores a `status` field
  (`new → contacted → in-progress → closed`) ready for an admin workflow.

## Roadmap (next steps to production)

1. **Email notifications** — plug nodemailer/Resend into
   `enquiryController.createEnquiry` (TODO marked in code) so each enquiry
   emails the right team.
2. **Auth for admin endpoints** — protect `GET /api/enquiries` and the status
   PATCH with JWT or session auth before going live.
3. **Admin panel** — a simple React route listing enquiries with status
   dropdowns; the API already supports it.
4. **Deploy** — client: Vercel/Netlify (set `VITE_API_URL`); server:
   Render/Railway; database: MongoDB Atlas. Or serve the built client from
   Express on a single VPS.
5. **Real contact details** — replace the placeholders in
   `ContactSection.jsx` (phone, email, address).
