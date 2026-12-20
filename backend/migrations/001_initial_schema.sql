-- 001_initial_schema.sql
-- Catalogue (vehicles, routes, rates, packages) + customer inquiries.
-- All money values are whole Indian Rupees (INR), as printed on the 2025-26 rate cards.

-- ---------------------------------------------------------------- vehicles
CREATE TABLE vehicle_types (
    id          SERIAL PRIMARY KEY,
    code        TEXT NOT NULL UNIQUE,          -- 'innova', 'tempo', ...
    name        TEXT NOT NULL,                 -- 'Innova / Aria / XUV'
    seats       INTEGER NOT NULL CHECK (seats > 0),
    rate_card   TEXT NOT NULL,                 -- which printed card the prices come from
    sort_order  INTEGER NOT NULL DEFAULT 0
);

-- Charges printed at the end of each rate card (full day, half day, waiting, night halt, ...)
CREATE TABLE extra_charges (
    id              SERIAL PRIMARY KEY,
    vehicle_type_id INTEGER NOT NULL REFERENCES vehicle_types(id) ON DELETE CASCADE,
    code            TEXT NOT NULL,             -- 'full_day', 'night_halt', ...
    label           TEXT NOT NULL,
    amount          INTEGER NOT NULL CHECK (amount >= 0),
    unit            TEXT NOT NULL,             -- 'per day (8 hours)', 'per hour', ...
    UNIQUE (vehicle_type_id, code)
);

-- ---------------------------------------------------------------- routes
-- A "route category" is a section of the rate card, e.g. "Nubra Valley Route".
CREATE TABLE route_categories (
    id          SERIAL PRIMARY KEY,
    code        TEXT NOT NULL UNIQUE,
    name        TEXT NOT NULL,
    description TEXT,
    sort_order  INTEGER NOT NULL DEFAULT 0
);

-- A "route" is one priced line of the rate card: a destination ("Hunder") or a
-- trip ("Diskit-Hunder-Pangong via Shyok in 3 days"), or an add-on/deduction.
CREATE TABLE routes (
    id            SERIAL PRIMARY KEY,
    code          TEXT NOT NULL UNIQUE,
    category_id   INTEGER NOT NULL REFERENCES route_categories(id),
    name          TEXT NOT NULL,
    duration_days INTEGER NOT NULL DEFAULT 1 CHECK (duration_days > 0),
    adjustment    TEXT CHECK (adjustment IN ('add', 'deduct')),   -- NULL = normal trip
    source        TEXT,                                           -- where the line was taken from
    is_active     BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE INDEX routes_category_idx ON routes(category_id);

-- Price of one route for one vehicle type.
--   drop_price   = one-way (taxi drops you and leaves)
--   return_price = round trip / taxi waits and brings you back ("Return"/"Pickup" column)
CREATE TABLE route_rates (
    id              SERIAL PRIMARY KEY,
    route_id        INTEGER NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
    vehicle_type_id INTEGER NOT NULL REFERENCES vehicle_types(id) ON DELETE CASCADE,
    drop_price      INTEGER CHECK (drop_price > 0),
    return_price    INTEGER CHECK (return_price > 0),
    UNIQUE (route_id, vehicle_type_id),
    CHECK (drop_price IS NOT NULL OR return_price IS NOT NULL)
);

-- ---------------------------------------------------------------- packages
CREATE TABLE packages (
    id          SERIAL PRIMARY KEY,
    code        TEXT NOT NULL UNIQUE,          -- url-friendly slug
    name        TEXT NOT NULL,
    nights      INTEGER NOT NULL CHECK (nights >= 0),
    days        INTEGER NOT NULL CHECK (days > 0),
    tagline     TEXT,
    start_point TEXT NOT NULL,
    end_point   TEXT NOT NULL,
    highlights  TEXT[] NOT NULL DEFAULT '{}',  -- "Major attractions"
    notes       TEXT[] NOT NULL DEFAULT '{}',  -- package specific notes
    sort_order  INTEGER NOT NULL DEFAULT 0,
    is_active   BOOLEAN NOT NULL DEFAULT TRUE
);

-- Day-wise itinerary
CREATE TABLE package_days (
    id           SERIAL PRIMARY KEY,
    package_id   INTEGER NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
    day_number   INTEGER NOT NULL CHECK (day_number > 0),
    title        TEXT NOT NULL,
    activities   TEXT[] NOT NULL DEFAULT '{}',
    overnight_at TEXT,
    UNIQUE (package_id, day_number)
);

-- Package <-> route relationship AND the pricing rule:
--   package price (per vehicle) = SUM(sign * quantity * route price for trip_type)
CREATE TABLE package_routes (
    id         SERIAL PRIMARY KEY,
    package_id INTEGER NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
    route_id   INTEGER NOT NULL REFERENCES routes(id),
    day_from   INTEGER,                        -- itinerary day this transfer starts
    trip_type  TEXT NOT NULL CHECK (trip_type IN ('drop', 'return')),
    quantity   INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    sign       SMALLINT NOT NULL DEFAULT 1 CHECK (sign IN (1, -1)),
    note       TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX package_routes_package_idx ON package_routes(package_id);
CREATE INDEX package_routes_route_idx ON package_routes(route_id);

-- General notes shown with packages/quotes (catalogue "Travel notes" + rate card rules)
CREATE TABLE travel_notes (
    id         SERIAL PRIMARY KEY,
    code       TEXT NOT NULL UNIQUE,
    text       TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

-- ---------------------------------------------------------------- inquiries
CREATE TABLE inquiries (
    id                BIGSERIAL PRIMARY KEY,
    reference         TEXT NOT NULL UNIQUE,                 -- 'LV-20261217-0001', shown to the customer
    status            TEXT NOT NULL DEFAULT 'new'
                      CHECK (status IN ('new', 'contacted', 'quoted', 'confirmed', 'cancelled')),
    -- customer
    full_name         TEXT NOT NULL,
    phone             TEXT NOT NULL,
    email             TEXT,
    -- trip
    travel_date       DATE NOT NULL,
    adults            INTEGER NOT NULL CHECK (adults >= 1),
    children          INTEGER NOT NULL DEFAULT 0 CHECK (children >= 0),
    package_id        INTEGER REFERENCES packages(id),
    vehicle_type_id   INTEGER REFERENCES vehicle_types(id),
    vehicles_count    INTEGER CHECK (vehicles_count > 0),
    pickup_location   TEXT,
    hotel_preference  TEXT,
    message           TEXT,
    -- price shown to the customer at submit time (transport estimate)
    estimated_total   INTEGER,
    currency          TEXT NOT NULL DEFAULT 'INR',
    quote             JSONB NOT NULL DEFAULT '{}'::jsonb,   -- full breakdown snapshot (email-ready)
    -- bookkeeping
    source_page       TEXT,
    email_status      TEXT NOT NULL DEFAULT 'pending'       -- for the future email phase
                      CHECK (email_status IN ('pending', 'sent', 'failed', 'skipped')),
    email_sent_at     TIMESTAMPTZ,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX inquiries_created_idx ON inquiries(created_at DESC);
CREATE INDEX inquiries_email_status_idx ON inquiries(email_status);

-- Routes picked by the customer for a custom trip (in addition to / instead of a package)
CREATE TABLE inquiry_routes (
    id         BIGSERIAL PRIMARY KEY,
    inquiry_id BIGINT NOT NULL REFERENCES inquiries(id) ON DELETE CASCADE,
    route_id   INTEGER NOT NULL REFERENCES routes(id),
    trip_type  TEXT NOT NULL CHECK (trip_type IN ('drop', 'return')),
    quantity   INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0)
);
CREATE INDEX inquiry_routes_inquiry_idx ON inquiry_routes(inquiry_id);
