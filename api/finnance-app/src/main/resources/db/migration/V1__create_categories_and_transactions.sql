CREATE TABLE categories (
                          id          uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
                          user_id     uuid,
                          name        varchar(60)  NOT NULL,
                          type        varchar(10)  NOT NULL CHECK (type IN ('INCOME', 'EXPENSE')),
                          created_at  timestamptz  NOT NULL DEFAULT now(),
                          updated_at  timestamptz  NOT NULL DEFAULT now(),
                          UNIQUE NULLS NOT DISTINCT (user_id, type, name)
);

CREATE TABLE transactions (
                            id            uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
                            user_id       uuid,
                            type          varchar(10)  NOT NULL CHECK (type IN ('INCOME', 'EXPENSE')),
                            amount_cents  bigint       NOT NULL CHECK (amount_cents > 0),
                            occurred_on   date         NOT NULL,
                            category_id   uuid         NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
                            title         varchar(60),
                            note          varchar(255),
                            created_at    timestamptz  NOT NULL DEFAULT now(),
                            updated_at    timestamptz  NOT NULL DEFAULT now(),
                            deleted_at    timestamptz
);

-- Month queries filter by owner and date, and ignore deleted rows
CREATE INDEX idx_transactions_user_date
  ON transactions (user_id, occurred_on)
  WHERE deleted_at IS NULL;

-- Speeds up joins and the RESTRICT check on categories
CREATE INDEX idx_transactions_category ON transactions (category_id);

-- Extra lock: Supabase's automatic API can't read these without a policy
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
