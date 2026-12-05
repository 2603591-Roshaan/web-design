# Trekit — Less Suffer, More Safar. 🏔️

Trekit is a simple, straightforward travel agency website for trips to northern Pakistan, Azad Kashmir, Lahore, and Karachi.

---

## 🎨 Strict Color Palette (5 Colors from your reference)
Every element and card on the website uses only the 5 colors from your uploaded palette image:
1. **Deep Pine Green (`#0b322a`)**: Hero background, top banner, valleys & hill station cards, footer.
2. **Forest Teal (`#265d50`)**: Mountain & lake cards, active filters, badges.
3. **Sky Mist Blue (`#baccd6`)**: Subtle borders, info pills, advice boxes.
4. **Warm Camel / Sand Gold (`#c89868` / `#dfa467`)**: "Book trip" buttons, mountain contour line, historical heritage cards.
5. **Light Sand Cream (`#dcd5cb` / `#f4f3ee`)**: Clean page background, cards, and input backgrounds.

> **No foreign colors**: No random browns, terracotta, or reds. All 13 destination cards are strictly styled with the palette.

---

## 🏔️ Realistic Mountain Elevation Profile
The SVG chart visually reflects actual physical altitudes:
- **Hunza Valley (Central Hunza / Karimabad)**: `2,400 meters`
- **Fairy Meadows**: `3,300 meters` — **The highest mountain peak graphic** on the contour line, soaring noticeably above the others with an animated pulsing marker.
- **Skardu (City & Valley floor)**: `2,225 to 2,500 meters` — Positioned lower on the valley floor.

Clicking any peak on the chart opens its full trip details.

---

## 💬 Plain, Human-Friendly English
All content across the website has been rewritten in short, clear sentences without marketing jargon:
- **Hero**: *"We take care of transport, good stays, and local guides for trips to northern Pakistan, Lahore, and Karachi."*
- **What's included**:
  - *Fixed prices*: What you see on the card covers transport, hotel, and breakfast. No surprise extras.
  - *Local guides*: A guide from the area who knows the roads, weather, and viewpoints.
  - *Small groups*: Max 12 people per group, so you have time to stop for chai and photos.
- **Trip details**: Simple, clear day-by-day plans, easy highlights, and practical altitude advice.

---

## ⭐ Traveler Reviews & Post a Review Section
A dedicated, fully interactive section where travelers can post reviews and read verified safar stories:
- **Rating Summary**: Live average score and stars updated dynamically as new reviews are posted.
- **Interactive Star Rating Picker**: 1 to 5 stars with hover preview and plain English rating feedback (e.g. *5 / 5 — Excellent safar!*).
- **Review Submission Form**:
  - Full Name (auto-filled if signed in)
  - City of origin (e.g., Lahore, Karachi, Islamabad)
  - Trip selector covering all 13 destinations
  - Safar feedback textarea with live character counter
- **Instant Live Display**: New reviews are immediately prepended with initials avatar, "Your Review" badge, smooth scrolling, and glow animation.
- **Persistent Storage**: Saved in `localStorage` so user reviews stay saved across browser reloads.
- **Direct Modal Integration**: In the trip details modal, travelers can click *"Write a review for this trip →"* to jump straight to the form with that destination pre-selected.

---

## 🎮 Trekit Fun Zone (Innovation Center)
A comprehensive suite of interactive travel modules designed as business innovations to captivate travelers:

### 1. 🧭 "Find My Trip" Quiz (Fun & Logical Matcher)
- **6 Relatable, Logic-Backed Questions**:
  1. *Leave Days & Duration*: 2–3 day weekend escape vs. 4-day break vs. 5–6 days vs. 7+ day expedition
  2. *"Bhai Bas 15 Min Walk" Fitness Check*: Zero hiking vs. 10k city/fort steps vs. light lake trails vs. 3–4 hour climbs
  3. *Weather & Altitude Preference*: Freezing 3,000m+ wind vs. crisp mountain breeze vs. misty green valleys vs. warm plains/coast
  4. *Ideal View*: Turquoise lakes vs. snowy peaks vs. pine meadows vs. ancient heritage alleys vs. ocean sunset waves
  5. *Road-Trip Squad Energy*: Roadside chai & pakoras vs. smooth highway & apricot cake vs. off-grid stargazing vs. city food runs
  6. *Wallet Reality Check*: Budget (< PKR 18.5k) to Grand Expedition (PKR 38k+)
- **Tailored Personality Archetypes, Match Explanation & One-Click Booking** directly to the matched destination.

### 2. 🧗‍♂️ "The Hike": Mystery Trails (Paid Quest with 100% Full Cashback!)
- **Selectable Real-Life Trails**:
  1. *Miran Jani & Mushkpuri Ridge (Galyat)* — PKR 8,500 · 1 Day Guided Quest
  2. *Passu Glacier & Suspension Bridges (Hunza)* — PKR 15,000 · 2 Days Guided Quest
  3. *Fairy Meadows to Nanga Parbat Base (Diamer)* — PKR 24,000 · 3 Days Guided Quest
  4. *Siri Paye Ridge & Makra Pass (Shogran)* — PKR 11,500 · 2 Days Guided Quest
- **Authentic Physical Easter Eggs**:
  - 🌲 **Tree Carvings**: Ancient GPS coordinates and symbols etched onto marked trail timbers.
  - 📱 **Weatherproof QR Codes**: Hidden behind trail rocks or bridge ropes—scan to reveal local folklore riddles & digital passes.
  - ☕ **Golden "Free Chai" Chits**: Waterproof envelopes hidden under hiker cairns—claim a free piping hot doodh patti chai at the summit dhaba!
  - 🧭 **Directional Compass Riddles**: Sealed wax envelopes given at basecamp with pace-by-pace clues.
  - 🎒 **Mystery Ranger Checkpoint**: Verified at the summit ridge by the Trekit trail guide.
- **The Grand Payoff (1st Group Only): 100% Full Cashback**: **ONLY the first group** to locate all 5 easter eggs and verify their passport with the summit ranger receives an **immediate 100% refund on their hike ticket**! Subsequent completing groups receive the official Trekit Trail Conqueror medal & digital certificate.

### 3. 🎁 Surprise Safar (Mystery Destination Trip)
- **Blind Booking Experience**: For thrill-seekers and indecisive squads.
- **3 Clear Budget Tiers**:
  - *Tier 1: Budget Wanderer* (PKR 14,000 / person) — 2-3 Days hill stations & pine valleys
  - *Tier 2: Classic Safar* (PKR 24,000 / person) — 4 Days deep green valleys & alpine lakes
  - *Tier 3: Grand Expedition* (PKR 38,000 / person) — 5-6 Days high-altitude peaks & cold desert
- **Suspenseful Reveal Timeline**:
  - 48 hours prior: Packing & weather clue sent (e.g., "pack heavy fleece & rain jacket").
  - 24 hours prior: Big reveal on WhatsApp with car number, driver details, and destination boarding pass.

### 4. 🎡 "Can't Decide? Spin the Safar Wheel"
- Crisp 2x HiDPI HTML5 canvas wheel with 13 destinations styled with the strict 5-color palette.
- Satisfying spin physics with easing deceleration.
- Displays a prominent text announcement popup (*"THE WHEEL STOPPED ON: ..."*) showing the chosen trip details without auto-booking, plus **View Trip Details**, **Proceed to Checkout** (auto-applying promo `SPIN500`), or **Spin Again**.

---

## 🔒 Secure Checkout & Payment Methods
- Clicking **"Proceed to Secure Checkout"** from any trip booking, **The Hike**, or **Surprise Safar** routes to the dedicated Checkout gateway before issuing a Safar Pass:
  - **Order Summary & Promo Bar**: Shows trip, date, travelers, pickup, and supports promo codes (`SPIN500` / `TREKIT500` for PKR 500 off).
  - **3 Payment Methods**:
    1. **Debit / Credit Card**: Visa, Mastercard, PayPak with live card number & expiry formatting.
    2. **Online Bank Transfer (1Link / IBFT / Raast)**: Official Meezan Bank IBAN copy-to-clipboard button, sender bank selector, and IBFT reference field.
    3. **Mobile Wallet**: JazzCash, EasyPaisa, Raast P2M, Sadapay, Nayapay with mobile number & CNIC verification.
  - **Safar Pass Receipt**: Displays booking ID (`#TRK-XXXXX`), pickup office, payment method used, verified status (`PAID & VERIFIED ✓`), and transaction ID (`TXN-XXXXXXXX`).

---

## 🏢 Trekit Offices & Pickup Pricing
- **Offices**:
  - **Islamabad**: F-8 Markaz
  - **Lahore**: Johar Town
  - **Karachi**: Bahria Town
- **Pickup Charges**:
  - **Islamabad (F-8 Office)**: Free / Standard
  - **Lahore (Johar Town)**: `+PKR 2,000 / person` for all trips except the Lahore trip (Free)
  - **Karachi (Bahria Town)**: `+PKR 3,000 / person` for all trips except the Karachi trip (Free)

---

## 📸 Verified Destination Photography & Realistic Prices
- **Accurate Destination Photos**:
  - **Lahore**: Authentic Badshahi Mosque red sandstone courtyards & minarets.
  - **Karachi**: Authentic Quaid's Tomb (Mazar-e-Quaid) white marble dome & gardens.
  - **Hunza, Fairy Meadows, Attabad Lake, Skardu, Deosai, Swat, Naran, Neelum, Saif-ul-Malook, Murree, Shogran**: All verified high-resolution Pakistan landmarks.
- **Realistic, Reasonable Market Rates**:
  - All 13 trip prices aligned with standard Pakistani group tour market rates (ranging from PKR 12,500 for weekend hill stations to PKR 42,000 for 7-day northern expeditions).

---

## 📁 Files Updated
- **[index.html](file:///c:/Users/CLASSIC/Downloads/roshaan%20aict/index.html)** — Fun Zone 4-card module, Quiz modal, The Hike Mystery Quest modal (1st group cashback), Surprise Safar modal, Spin the Wheel modal, Secure Checkout modal, and updated Safar Pass receipt.
- **[styles.css](file:///c:/Users/CLASSIC/Downloads/roshaan%20aict/styles.css)** — Strict 5-color palette styles for the Fun Zone, modals, Spin Wheel, and Secure Checkout payment UI.
- **[app.js](file:///c:/Users/CLASSIC/Downloads/roshaan%20aict/app.js)** — Verified destination photos, realistic prices, witty Quiz, The Hike & Surprise Safar checkout routing, HiDPI Spin Wheel physics + text popup, and multi-method Checkout payment processor.
- **[README.md](file:///c:/Users/CLASSIC/Downloads/roshaan%20aict/README.md)** — Comprehensive documentation.
 