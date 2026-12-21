# Project memory

## Product intent & audience

- HostelDrop: mobile-first React (Vite) food-pooling web app for NIT Silchar hostel students to schedule, pool, and track group food deliveries with automated wallet credits.
- Core mechanic: individual carts/checkouts per student; when a pool hits its paid-order target at cutoff, each participant gets a ₹20 wallet credit (offsetting the standard ₹25 delivery fee).
- Single demo user: Abhijnyan Das, Hall A, Room 204; campus wallet starts at ₹520.

## Brand personality & voice

- Friendly, student-casual ("Hungry, Abhijnyan?"), but trust-forward around money (clear fee/credit breakdowns, "no bill splitting" messaging).
- Status language: OPEN / Qualified / Target Missed at Cutoff; encouraging nudges ("1 more needed!").

## Visual design & UX direction

- Mobile app shell with persistent 5-tab bottom nav: Home, Explore, My Pools, My Orders, Profile.
- Palette: orange primary (brand + CTAs), green for savings/qualification states, amber for fallback/warning; progress bars and progress rings use orange/green fills.
- Rounded chips (rounded-full), soft shadows, clean sans-serif (Inter / Plus Jakarta Sans style), Unsplash food photography with clean gradient fallbacks.
- Sticky bottom CTAs/stripes on Menu, Cart, Checkout, Pool Details for primary actions.
- Patterned screens: countdown badges on pool cards, veg/non-veg indicators, live activity feeds, toasts for confirmations (e.g., share-link copy).
- Icons via lucide-react; `@/` path alias for modules (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Stack: vite-react, Tailwind, hooks; all state is local/in-memory (no backend) — checkout, wallet, pools, orders, and search all mutate one shared local data model.
- Seed data: 4 restaurants (Campus Bites, Silchar Spice Hub, Dosa Plaza Campus, Night Owl Chai & Snacks), 4 open pools (Campus Bites at 4/6 so user join → 5/6), active order #HD-8842 (OTP 4829 — demo value, treat as data not a secret), 2 past orders.
- Pool rules: drop times ≥ 90 minutes ahead or "Tomorrow Dinner" advance pool; cutoff locks at T-60 mins; ₹20 credit on reaching target (typically 6/6); missed target offers solo-order switch (standard fee) or free exit with full refund.
- Checkout flow: wallet payment deducts balance, increments pool paid count, adds user to participants, generates OTP + order, navigates to Live Pool.
- Fixed fee model: ₹25 delivery fee upfront, ₹18 taxes/packing, conditional −₹20 wallet credit shown as highlighted green row.
- Live Pool screen has demo state tabs (Closing 5/6, Qualified 6/6, Missed 4/6) plus "+ Simulate Friend Join" and "Advance Status" tracking buttons for presentations.
- Auth: none implemented; wallet balance and OTP/QR handoff are display/demo features only — no real credentials or tokens should ever be stored in code or memory.

## Open questions & assumptions

- No persistence layer yet; state resets on reload. Backend/database integration is unaddressed.
- Restaurants, menu items, pricing, drop points (Hall A Main Gate Security Desk, 100m zone), and user data are illustrative seed content, not verified real data.
- Actual payments (UPI/card), real OTP verification, and Swiggy Money integration are simulated only.
- Route-compatibility tagging of kitchens is cosmetic; no real routing/logistics logic.