CREATE TABLE IF NOT EXISTS members (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    membership_type VARCHAR(30) NOT NULL
        CHECK (membership_type IN ('estudiante', 'docente', 'externo')),
    active BOOLEAN NOT NULL DEFAULT TRUE
);