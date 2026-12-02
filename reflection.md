# Reflection

## 1. What Row Level Security does that hiding the key does not
Hiding the publishable key only makes guessing or copying it harder, whereas a client app can still send direct requests to the REST endpoint. Row Level Security enforces access rules inside Postgres on every query, so only permitted rows and operations—such as `anon` `select` on `products`—are allowed even if someone inspects the request.

## 2. Why the computed field belongs in the ViewModel instead of a table column
`fullyBooked` is derived from `stock` (`p.stock === 0`)[cite: 9]. Storing it as a database column duplicates data that already exists in `stock` and risks going out of sync if `stock` changes[cite: 9]. Putting it in the ViewModel keeps `stock` as the single source of truth while keeping derived UI state out of the JSX.

## 3. Why a search with no matches returning `200` and an empty array is correct
A search query with zero matching rows is a valid request that succeeded at the HTTP and query level, not a server or network error. Returning `200` with `[]` lets the ViewModel move cleanly into the `empty` state and display a no-results message instead of treating no matches as a failure.

## 4. Which of the four states was hardest to build, and what I learned
The `error` state with working `retry` was the hardest because its not just a passive UI state, it has to trigger a fresh fetch on demand. I learned how incrementing an `attempt` counter inside `retry()` cleanly re-runs `useEffect`, resets status back to `loading`, and recovers without reloading the whole page.

## 5. File per layer and what each does
* **Model (`CatalogModel.js`, `DetailModel.js`):** Fetches station data from Supabase.
* **ViewModel (`CatalogViewModel.js`, `DetailViewModel.js`, `HomeViewModel.js`):** Manages async state, derived values like `fullyBooked` and `featured`, and retry actions.
* **View (`Catalog.js`, `Detail.js`, `Home.js`):** Renders UI for each state without fetching data or holding business rules.
* **Entry/Routing (`main.js`, `App.js`):** Exposes hooks on `window` and routes hash URLs to screens.

## 6. One thing worse about this build than our group's GC2 build
The UI/UX design is noticeably more barebones than our group's GC2 build—it uses minimal plain CSS cards and basic links/buttons rather than a polished visual layout and richer interactive flow.