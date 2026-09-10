# DriveX Transportation

A modern ride-calling and transportation web platform featuring interactive map routing, transparent distance-based fare calculation, multi-hub vehicle selection, booking and payment flows, and vehicle inventory management.

---

## Overview

**DriveX Transportation** is designed as a user-friendly ride-sharing platform that empowers riders with direct access to transportation without relying on variable third-party driver surge pricing. Users can browse available cars at designated pickup hubs across Dhaka (such as Uttara and Airport Road), inspect vehicle specifications, calculate trip distances, simulate payment via mobile financial services (bKash, Nagad, Rocket), and monitor trip and wallet transaction histories.

The platform is fully deployable as a static frontend application (on Vercel, GitHub Pages, or any static HTTP web server) and also includes a Python Flask backend option for server-side MongoDB Atlas operation.

---

## Technologies Used

- **Frontend Core**: HTML5, Vanilla CSS3, JavaScript (ES6+)
- **Map & Routing**: [Leaflet](https://leafletjs.com/), [Leaflet Routing Machine](https://www.liedman.net/leaflet-routing-machine/), OpenStreetMap tile layers, Nominatim geocoding API
- **Typography & Icons**: Google Fonts (Poppins), FontAwesome 6
- **Persistence & State**: Client-side `localStorage` with unified `DriveXStore` data manager
- **Hosting & Deployment**: Vercel (`vercel.json`), GitHub Pages, Static HTTP Server (`npx serve` / Python `http.server`)
- **Backend Reference (Optional)**: Python 3, Flask, PyMongo, MongoDB Atlas

---

## Available Pages & Flows

| Page | URL Path | Description |
|---|---|---|
| **Home** | `index.html` (or `/`) | Landing page with hero ride search, interactive Leaflet map, service overview, and footer links. |
| **Sign In** | `login.html` | Role-based authentication (Rider, Employee, Admin) with one-click quick demo accounts. |
| **Register** | `register.html` | New account registration with dynamic field switching based on account role. |
| **User Dashboard** | `user_dashboard.html` | Rider hub with quick ride search, welcome banner, language picker, and profile dropdown. |
| **Choose Ride** | `route.html` | Interactive pickup hub selection, route calculation, vehicle comparison, and live fare estimation. |
| **Payment** | `payment.html` | Booking checkout with bKash, Nagad, and Rocket payment method options. |
| **Wallet** | `wallet.html` | Total expenditure tracking and transaction history. |
| **Activity** | `activity.html` | Confirmed and completed trip history records with plate numbers and route details. |
| **Fleet Portal** | `employee_dashboard.html` | Staff portal for vehicle inventory review, live search, adding new cars, and decommissioning. |

---

## Demo Credentials (Instant Access)

To test the application without manual registration:

- **Rider Account**:
  - Email: `user@drivex.com`
  - Password: `password123`
  - Role: **User**
- **Staff / Fleet Manager**:
  - Email: `employee@drivex.com`
  - Password: `password123`
  - Role: **Employee**
- **Administrator**:
  - Email: `admin@drivex.com`
  - Password: `password123`
  - Role: **Admin**

---

## Project Structure

```
drive-x-main/
├── index.html                  # Production deployment homepage
├── login.html                  # Sign in page
├── register.html               # Registration page
├── user_dashboard.html         # User dashboard
├── route.html                  # Ride & route selection
├── payment.html                # Booking checkout
├── wallet.html                 # Wallet transactions
├── activity.html               # Ride history
├── employee_dashboard.html     # Fleet management portal
├── static/
│   ├── home.css                # Homepage styles
│   ├── register.css            # Auth styles
│   ├── user_dashboard.css      # Dashboard, wallet & activity styles
│   ├── route.css               # Map & car selection styles
│   ├── payment.css             # Checkout styles
│   ├── employee_dashboard.css  # Staff dashboard styles
│   ├── js/
│   │   ├── store.js            # Unified client-side store & demo state
│   │   └── employee_dashboard.js
│   └── image/                  # Fleet, payment, and UI assets (22 images)
├── vercel.json                 # Vercel static routing configuration
├── .gitignore                  # Git ignore rules
├── .env.example                # Configuration template for Flask/MongoDB
├── README.md                   # Project documentation
└── DriveX-main/                # Python Flask application source
    ├── app.py
    ├── requirements.txt
    ├── drivex.sql
    ├── templates/
    └── static/
```

---

## Location & Mapping Functionality

- **Map Engine**: Built with Leaflet map controls centered on Dhaka (`[23.8103, 90.4125]`).
- **Station Hubs**:
  - **DriveX Pickup Point 1**: Uttara Sector 10 / Mirpur Road (`23.8770, 90.3228`)
  - **DriveX Pickup Point 2**: Airport Road / Jasimuddin Avenue (`23.8519, 90.4081`)
- **Geocoding**: OpenStreetMap Nominatim search suggestions with client-side debouncing (350ms) and fallback coordinates if rate limited.
- **Routing & Distance**: Leaflet Routing Machine waypoint computation and Haversine formula calculation for trip distance.
- **Fare Policy**: Transparent base rate of **25 BDT per kilometer** applied across all vehicles.

---

## Ride Booking & Payment Flow (Frontend Prototype Status)

> **Important Disclosure**: This application runs as a production-grade frontend prototype for portfolio and demonstration purposes.
> - **Ride Dispatch**: Clicking "Confirm Payment" records the trip into your local Activity and Wallet history. No physical vehicle is dispatched.
> - **Payments**: Supports selecting bKash, Nagad, or Rocket. No real financial charges or card deductions occur.
> - **Data Persistence**: All added vehicles, registered users, and ride bookings are persisted in your browser's `localStorage` via `DriveXStore`.

---

## Local Development & Testing

### Option 1: Static Web Server (Recommended)

Serve the repository with any static HTTP server from the root directory:

**Using Python:**
```bash
python3 -m http.server 3000
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

**Using Node.js (`npx serve`):**
```bash
npx -y serve -p 3000 .
```

---

### Option 2: Flask Backend Server (Optional)

If you wish to run the Python Flask server with MongoDB Atlas:

1. Navigate to the `DriveX-main/` directory:
   ```bash
   cd DriveX-main
   ```
2. Create and activate a virtual environment:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure `.env` in `DriveX-main/`:
   ```bash
   cp ../.env.example .env
   # Edit .env and insert your SECRET_KEY and MONGODB_URI
   ```
5. Run the Flask application:
   ```bash
   python app.py
   ```
   Open [http://127.0.0.1:5000](http://127.0.0.1:5000).

---

## Deployment Instructions

### Deploying to Vercel

1. Push or import this repository to GitHub.
2. In your [Vercel Dashboard](https://vercel.com/), click **"Add New Project"** and select this repository.
3. Configuration:
   - **Framework Preset**: *Other*
   - **Root Directory**: `./` (default)
   - **Build Command**: *None* (leave empty)
   - **Output Directory**: `./` (default)
4. Click **Deploy**. Vercel will immediately serve the application statically using `vercel.json`.

---

### Deploying to GitHub Pages

1. Go to your repository settings on GitHub: **Settings > Pages**.
2. Under **Build and deployment**:
   - **Source**: *Deploy from a branch*
   - **Branch**: `main` (or `master`), folder: `/ (root)`
3. Click **Save**.
4. All asset links and navigation routes use relative paths, ensuring complete compatibility with GitHub Pages custom domains and subpaths (e.g. `https://username.github.io/DriveX/`).

---

## Known Limitations & Considerations

1. **Third-Party Rate Limits**: The geocoding suggestions rely on the free OpenStreetMap Nominatim endpoint. If many rapid requests are sent, the service may briefly throttle responses. The app includes graceful fallbacks to ensure smooth operation.
2. **Local Storage Scoping**: Because demo state is saved in `localStorage`, clearing your browser cache resets the fleet and ride history back to the initial default seed data.
3. **No Real-Time GPS Tracking**: Driver locations on the map represent designated station hubs rather than simulated live GPS vehicle telemetry.

---

## License

Created for educational, demonstration, and portfolio showcase purposes.
All rights reserved © 2025 DriveX Technologies Inc.

## Live Demo

🚀 [View Live Demo](https://drivex-main.vercel.app/)
