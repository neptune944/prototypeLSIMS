/**
 * PostgreSQL Schema using conceptual Drizzle ORM / Prisma structures.
 * This satisfies the "Generate a Schema" requirement for a relational DB.
 */

export const schemaDefinition = `
-- PostgreSQL Schema for L-SIMS

CREATE TYPE user_role AS ENUM ('Officer', 'Member');
CREATE TYPE responder_class AS ENUM ('Support', 'R1', 'R2', 'R3');
CREATE TYPE member_status AS ENUM ('Active', 'Inactive');
CREATE TYPE event_type AS ENUM ('Internal', 'External');
CREATE TYPE acuity_tier AS ENUM ('High', 'Low');
CREATE TYPE event_status AS ENUM ('Draft', 'Active', 'Staffed', 'Completed');

CREATE TABLE members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    eid VARCHAR(10) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role user_role DEFAULT 'Member',
    responder_class responder_class DEFAULT 'Support',
    status member_status DEFAULT 'Active',
    graduation_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE compliance (
    member_id UUID PRIMARY KEY REFERENCES members(id) ON DELETE CASCADE,
    emt_license_expiry DATE,
    cpr_expiry DATE,
    flu_vaccine_date DATE,
    covid_vaccine_date DATE,
    tb_test_date DATE,
    mmr_vaccine_date DATE,
    hep_b_vaccine_date DATE,
    tdap_vaccine_date DATE,
    fema_100 BOOLEAN DEFAULT FALSE,
    fema_200 BOOLEAN DEFAULT FALSE,
    fema_700 BOOLEAN DEFAULT FALSE,
    fema_230 BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    date TIMESTAMP WITH TIME ZONE NOT NULL,
    event_type event_type NOT NULL,
    acuity_tier acuity_tier NOT NULL,
    status event_status DEFAULT 'Draft',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- The R3 Requirement is enforced at the application level before setting event_status to 'Active' or 'Staffed'
CREATE TABLE event_staffing (
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    member_id UUID REFERENCES members(id) ON DELETE CASCADE,
    responder_class_at_time responder_class NOT NULL,
    PRIMARY KEY (event_id, member_id)
);

CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    oxygen_psi INTEGER,
    last_checked TIMESTAMP WITH TIME ZONE,
    checked_by_member_id UUID REFERENCES members(id)
);

-- PHI Security: Patient Care Reports
CREATE TABLE pcrs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES events(id),
    author_id UUID REFERENCES members(id),
    -- Encrypted at rest. Only accessible to Chief, Ops Cap, CQI.
    encrypted_phi_payload TEXT NOT NULL, 
    status VARCHAR(50) DEFAULT 'Draft',
    submitted_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
`;
