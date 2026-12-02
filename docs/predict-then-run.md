# Predict, then run

**Function:** `fetchProducts(search)` in `CatalogModel.js`

**Searches for descriptors or labels in the backend.** ...

## Predictions (written before running anything)

| # | Input | My predicted output |
|---|-------|---------------------|
| 1 | `"UP"` | UP Town Center (AC), UP Town Center (DC), UP Techno Hub (AC) |
| 2 | `" "` | Ayala Malls Marikina (AC), Ayala Malls Vertis North (AC), Opus Mall (AC), SM North EDSA (AC), UP Techno Hub (AC), UP Town Center (AC), UP Town Center (DC), V-Green One Katipunan (DC), WeCharge Hyperfast (DC)  |
| 3 | `"Cubao"` | [] |

## Real output

| # | Input | Real output |
|---|-------|-------------|
| 1 | `"UP"` | '["UP Techno Hub (AC)","UP Town Center (AC)","UP Town Center (DC)"]' |
| 2 | `" "` | '["Ayala Malls Marikina (AC)","Ayala Malls Vertis North (AC)","Opus Mall (AC)","SM North EDSA (AC)","UP Techno Hub (AC)","UP Town Center (AC)","UP Town Center (DC)","V-Green One Katipunan (DC)","WeCharge Hyperfast (DC)"]' |
| 3 | `"Cubao"` | '[]' |

## Mismatches and why
**Input 1:** Predicted the correct stations in the wrong order. However, the database sorts by name because the URL says order=name, making it appear in an alphabetical order.

**Input 2:** Predicted all stations since all stations includes a space.

**Input 3:** No match.