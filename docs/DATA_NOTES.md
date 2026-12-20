# Data notes: where the data comes from and what to confirm

## Sources

| Source document | What was taken | Stored in |
| --- | --- | --- |
| *Gonay Travels — Ladakh Tour Catalogue* (8 pages) | 5 packages: name, nights/days, tagline, day-wise itinerary, major attractions, travel notes, services | `backend/seed_data/packages.json`, `reference.json` → `travel_notes` |
| *Rate List of Taxis for the Financial Year 2025-2026* (scanned, 22 photos) | Drop / Return prices for 5 car types (Fortuner; Crysta/Scorpio-N; Innova/Aria/XUV; Xylo/Scorpio/Ertiga; Eeco/Van), Nubra-from-Diskit table, full/half day, waiting, extra entry and night halt charges, 50% advance rule | `backend/seed_data/source/taxi_rates.csv`, `nubra_local.csv` |
| *Ladakh Maxi-Cab Operators Co-op — Rate list for 12 seater 2025-2026* | Drop / Pickup prices for the Tempo Traveller (355 lines), full/half day, waiting, extra entry, night halt, per-km rate | `backend/seed_data/source/tempo_rates.csv` (parsed from the PDF text) |

`backend/seed_data/source/merge.py` combines the three tables into **`backend/seed_data/routes_rates.csv`** (one row per route, one
drop/return column pair per vehicle). Lines that appear in both cards under different spellings (e.g. *Deskit, Hundur* / *Diskit-Hunder*)
are matched into one route. Every row keeps a `sources` column naming the card and page/serial number it came from.
Rebuild with:

```bash
cd backend
python seed_data/source/merge.py seed_data/source seed_data/routes_rates.csv
python -m app.seed
```

## How a package price is built

The catalogue has itineraries but **no prices**. Package prices are therefore built from the rate-card lines that match each
itinerary (`transport` in `packages.json`), e.g. the Classic tour = airport drop on day 1 + *Shanti Stupa-Hall of Fame-Market* +
*Shey-Thiksay* + *Diskit-Hunder-Pangong via Shyok in 3 days* + airport drop on day 6.
The API returns these lines with every quote, so the calculation is always visible. To change how a package is priced, edit its
`transport` list and re-run `python -m app.seed`.

The website shows this as an **estimated vehicle cost**. Hotels, camps, permits and entry fees are not in any of the documents and
are not priced. The inquiry records the customer's hotel preference so the team can quote them.

## Please confirm with Gonay Travels

1. **Package → rate-line mapping** (`packages.json` → `transport`). Choices made:
   - Leh local sightseeing = *Shanti Stupa-Hall of Fame-Market* + *Shey-Thiksay* (no single card line covers Shanti Stupa, Leh Palace, Hall of Fame, Shey and Thiksey together).
   - Grand Explorer (Hanle / Tso Moriri) = card *Code 1* circuit + *Include Hanle* − *Exclude Turtuk*. The 12-seater card has no "exclude Turtuk" line, so **Tempo shows "price on request"** for this package.
   - Srinagar and Manali packages: the 2-day road journey uses the card's *Srinagar in 2 days* / *Manali in 2 days* **drop (one way)** price. Day 1 in Srinagar / Manali is not on the Leh cards and is noted as "quoted separately".
   - Manali package, Tso Moriri overnight (days 10-11) = *Nyoma-Loma Bend-Tsomoriri via Mahay Bridge in 1/2 days* (the 2-day Tso Moriri line via Chumathang/Mahe Bridge).
2. **Seat counts** are not printed on the cards. Used: Eeco 4, other cars 6, Tempo 12 (`reference.json`). They only decide the *suggested* number of vehicles.
3. **Missing scan page.** The scanned taxi card is missing the first page of the Sham route (Alchi ... Hemis Shukpachan, about 23 stations). The second photo is the Stok-route page again. For those stations only the 12-seater price exists, so car prices show as unavailable until that page is added to `seed_data/source/taxi_rates.csv`.
4. **Probable printing errors** on the taxi card, stored as noted:
   - *Mangu*, Xylo return printed **40278**. Stored as **4027** (every other column is about 4,000).
   - *Shey-Thiksay-Stok-Zangdok Palgiri*, Fortuner return printed **4762** while Crysta is 2511. Stored as printed. Please confirm.
5. **Cut-off column.** On scan page "Kharu ... Skidmang" the right edge cuts the last digit of the Eeco *Return* column. It was read from a zoomed crop and checked against the usual Return/Drop ratio (about 1.30). Please confirm if exact values matter.
6. **Nubra "from Diskit" table** prints a single Drop/Return pair under the Innova column. Stored as Innova prices only.
7. "Stout Route" on the cards is shown as **Eastern Ladakh (Stok / Changthang)** on the website.
