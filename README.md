# Swiggy HostelDrop

**Swiggy HostelDrop** is a scheduled, campus-level food-delivery pooling web app prototype built for **Swiggy Food for Thought 2.0**.

Designed around residential campuses like **NIT Silchar**, HostelDrop lets students join existing hostel pools directly from search—or create a new pool in advance—so they can split delivery costs while keeping every student's cart, payment, and receipt completely separate.

---

## The Problem
On residential college campuses located away from town hubs, everyday food ordering breaks down in five ways:
- **Small-Cart Fee Penalty:** Delivery, platform, packaging, and surge charges disproportionately inflate low-value student meals, leading to cart abandonment.
- **Split-Bill Hassle:** Group ordering often forces one student to pay upfront and chase roommates later for repayment.
- **Unthrottled Meal-Rush Spikes:** On bad-mess nights, sudden waves of unscheduled orders overload nearby kitchens and cause delays.
- **Gate & Last-Mile Drag:** Riders lose time waiting at hostel gates or calling students individually for solo orders.
- **No Search-Level Pool Discovery:** Even when classmates order from the same area at the same time, the app doesn't surface open, location-matched pools during search.

---

## The Solution
HostelDrop adds discovery-first, scheduled pooling on top of Swiggy's checkout flow with clear operational guardrails:

- **Smart Pool Matching:** Pools are grouped by **Drop Time + Drop Location (100m hostel zone) + Route-Compatible Restaurants** (with a **1 km radius** fallback filter).
- **Search-First Discovery:** Searching for any dish or restaurant immediately surfaces open pools matching the student's drop zone.
- **User-Created & Advance Pools:** Any student can start a new pool if one doesn't exist for that combination—either **at least 90 minutes ahead** or **a day in advance** (e.g., for known bad-mess dinners) so kitchens can plan prep early.
- **Independent Carts & Payments:** Every student builds their own cart, pays their own bill, and receives their own receipt.
- **Swiggy Money Commitment Hold:** A refundable hold prevents ghost joins and last-minute drop-outs from destabilizing a pool.
- **Per-Restaurant SLA Resilience:** If one kitchen in a multi-restaurant batch delays, on-time orders still dispatch on schedule while SLA credits apply only to the delayed kitchen.

---

## How It Works (90-Minute Rule)
1. **Search & Discover:** Find open pools matching your hostel drop zone and route-compatible kitchens.
2. **Join or Create:** Join an active pool with your own cart, or create a new pool (minimum **90 minutes** before drop time, or in advance).
3. **Individual Checkout & Hold:** Pay your own order total and authorize the refundable **Swiggy Money / Campus Wallet** hold.
4. **Cutoff Lock (`T-60`):** After the ~20–30 minute join window, the pool locks 60 minutes before delivery:
   - **Pool Qualified (e.g., 6/6):** Batch locks for prep and the **₹20 pooling credit** is unlocked.
   - **Target Missed:** Students choose to **Switch to Solo** (standard fee) or **Exit Free** (full refund).
5. **Prep & Dispatch (`T-60` to `T-0`):** Kitchens prepare orders to hit the fixed drop time in one planned route run.
6. **Drop-Point Handoff (`T-0`):** Students collect their labeled bags at the fixed hostel drop point (e.g., *Hall A Main Gate Security Desk*) using a **4-digit OTP / QR pass**.

**Pool Lifecycle:**
`OPEN` → `CUTOFF_LOCKED` → `QUALIFIED` *(or `TARGET_MISSED`)* → `PREPARING` → `DISPATCHED` → `DELIVERED`

---

## Key Prototype Features
- **Campus Home & Pool Discovery:** Meal window tabs (`Lunch`, `Dinner • 8:30 PM`, `Late Night`), cuisine filters, live countdowns, and qualification progress bars.
- **Pool Details & Restaurant Menus:** Full menu browsing across campus restaurants (`Campus Bites`, `Silchar Spice Hub`, `Dosa Plaza Campus`, `Night Owl Chai & Snacks`) with `Veg Only` filters and cart steppers.
- **Personal Cart & Individual Checkout:** Transparent fee breakdown showing standard delivery fee (`₹25`) and conditional pooling credit (`-₹20`), plus UPI, Card, and Campus Wallet / Swiggy Money Hold options.
- **Interactive Live Pool Demo:** Switch between `Closing (5/6)`, `Qualified (6/6)`, and `Missed (4/6)` states, simulate a friend joining to unlock the ₹20 credit, and test the `Target Missed` fallback flow.
- **Order Tracking & OTP/QR Handoff:** Live batch status timeline with a generated 4-digit OTP and QR code.
- **Create Delivery Pool:** Enforce the ≥90-minute / advance booking rule with hostel block chips and drop-point selection.

---

## Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Icons:** Lucide React
- **State & Persistence:** React Context + `localStorage` (frontend-only interactive prototype with pre-loaded NIT Silchar seed data and simulated payments)

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Run Locally
```bash
# 1. Clone the repository
git clone [https://github.com/diansade/hosteldrop.git](https://github.com/diansade/hosteldrop.git)
cd hosteldrop

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
