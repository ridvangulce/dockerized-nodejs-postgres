CREATE TABLE
    IF NOT EXISTS products (
        id BIGSERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        price NUMERIC(10, 2),
        created_at TIMESTAMPTZ DEFAULT NOW ()
    );

INSERT INTO
    products (name, price)
VALUES
    ('Initial Phone', 800),
    ('Initial Laptop', 1000) ON CONFLICT DO NOTHING;