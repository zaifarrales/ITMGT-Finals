# WattSpot

## 1. What it is
WattSpot is a solo React + Supabase web app built around an MVVM structure (`Model`, `ViewModel`, `View`) with hash routing (`#/` for Home, `#/stations` for the stations list, and `#/station/:id` for station details). Users can browse available stations, search by station name, inspect station details, and see when a station has zero free sockets (`fullyBooked`).

## 2. Which business
WattSpot is a solo version of our group's Quezon City EV charger reservation concept, where drivers check free chargers before driving and reserve a socket for a ₱50 reservation fee. This build uses its own Supabase project, GitHub repository, and codebase.

## 3. How to run it
1. Copy `config.example.js` to `config.js` and add your Supabase project URL and publishable key (`sb_publishable_...`).
2. Run `db/schema.sql` and `db/seed.sql` in Supabase to create the tables, enable Row Level Security, set up read access on `products`, and seed the station rows. 
3. Serve the project over `http://localhost` (for example, on port `8000`) and open it in a browser rather than opening `index.html` directly via `file://`.

## 4. Your tables
* `products`: Stores charging station records (`id`, `sku`, `name`, `category`, `price`, `stock`) with Row Level Security enabled and public `anon` select access.
* `orders`: Stores reservation/order records with Row Level Security enabled.
* `order_items`: Stores line items linking orders and products with Row Level Security enabled.

## 5. Known limitations
* **Read-only catalog flow:** The current build focuses on browsing, searching, and viewing station details rather than completing live socket reservations or writing `orders` / `order_items`.
* **Free Supabase project pausing:** Free-tier Supabase projects can pause after roughly a week of inactivity and need to be woken up before grading.
* **Client-side / static script setup:** The app uses browser React/Babel scripts and a client-side publishable key in `config.js` (gitignored), without a separate backend server[cite: 4, 11, 18].