CREATE TABLE IF NOT EXISTS products (
    id                 TEXT PRIMARY KEY,
    category_id        TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    title              JSONB NOT NULL DEFAULT '[]'::jsonb,
    subtitle           TEXT NOT NULL DEFAULT '',
    image              TEXT NOT NULL DEFAULT '/whey-card.jpg',
    sku                TEXT UNIQUE,
    price_num          BIGINT NOT NULL DEFAULT 0,
    stock              INTEGER NOT NULL DEFAULT 0,
    serving_size       TEXT NOT NULL DEFAULT '',
    servings_count     INTEGER NOT NULL DEFAULT 0,
    description        TEXT NOT NULL DEFAULT '',
    ingredients        TEXT NOT NULL DEFAULT '',
    tags               JSONB NOT NULL DEFAULT '[]'::jsonb,
    nutrition          JSONB NOT NULL DEFAULT '[]'::jsonb,
    sizes              JSONB NOT NULL DEFAULT '[]'::jsonb,
    default_size_index INTEGER NOT NULL DEFAULT 0,
    status             TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'out_of_stock')),
    featured           BOOLEAN NOT NULL DEFAULT FALSE,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
