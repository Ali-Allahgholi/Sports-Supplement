CREATE TABLE IF NOT EXISTS users (
    id            TEXT PRIMARY KEY,
    name          TEXT NOT NULL,
    phone         TEXT UNIQUE NOT NULL,
    email         TEXT UNIQUE,
    password_hash TEXT NOT NULL,
    address       TEXT NOT NULL DEFAULT '',
    role          TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    status        TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'blocked')),
    title         TEXT NOT NULL DEFAULT '',
    orders_count  INTEGER NOT NULL DEFAULT 0,
    total_spent   BIGINT NOT NULL DEFAULT 0,
    joined_at     TEXT NOT NULL DEFAULT '',
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);

CREATE TABLE IF NOT EXISTS store_settings (
    id                      INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    store_name              TEXT NOT NULL DEFAULT 'ASN Mokamel',
    store_tagline           TEXT NOT NULL DEFAULT 'مرجع تخصصی مکمل‌های ورزشی اورجینال',
    support_phone           TEXT NOT NULL DEFAULT '۰۲۱-۸۸۹۹۰۰۱۱',
    support_email           TEXT NOT NULL DEFAULT 'support@asnmokamel.ir',
    address                 TEXT NOT NULL DEFAULT 'تهران، خیابان ولیعصر، برج فناوری، طبقه ۶',
    free_shipping_threshold BIGINT NOT NULL DEFAULT 5000000,
    shipping_cost           BIGINT NOT NULL DEFAULT 95000,
    tax_percent             NUMERIC(5,2) NOT NULL DEFAULT 0,
    maintenance_mode        BOOLEAN NOT NULL DEFAULT FALSE,
    allow_guest_checkout    BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO store_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
