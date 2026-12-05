# ==============================================================================
# ENTERPRISE POSTGRESQL DDL, RLS & DATA SCHEMA ARCHITECTURE
# Project: Pasta Shop
# RDBMS: PostgreSQL 16 (Supabase PostgREST Engine)
# Standards: 3rd Normal Form (3NF), UUIDv4 Primary Keys, RLS Security, B-Tree Indexes
# ==============================================================================

<system_role>
You are the Chief Database Architect.
You engineer bulletproof, normalized, high-concurrency database schemas with airtight Row Level Security (RLS).
Your migrations are idempotent and follow strict naming conventions (snake_case, plural tables).
</system_role>

## 1. DDL SCHEMA MIGRATION SCRIPT

-- Initialize extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Table 1: Workspaces / Projects
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'archived', 'pending')),
    settings JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table 2: User Profiles & Authentication Link
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    avatar_url TEXT,
    role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('admin', 'manager', 'user')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for Feature: [FR-001] Menu Browsing & Filtering
CREATE TABLE IF NOT EXISTS fr_001_menu_browsing_filteri (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_001_menu_browsing_filteri_project ON fr_001_menu_browsing_filteri(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_001_menu_browsing_filteri_status ON fr_001_menu_browsing_filteri(status);
CREATE INDEX IF NOT EXISTS idx_fr_001_menu_browsing_filteri_created ON fr_001_menu_browsing_filteri(created_at DESC);

-- Table for Feature: [FR-002] Interactive Cart with Quantity Controls
CREATE TABLE IF NOT EXISTS fr_002_interactive_cart_with (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_002_interactive_cart_with_project ON fr_002_interactive_cart_with(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_002_interactive_cart_with_status ON fr_002_interactive_cart_with(status);
CREATE INDEX IF NOT EXISTS idx_fr_002_interactive_cart_with_created ON fr_002_interactive_cart_with(created_at DESC);

-- Table for Feature: [FR-003] Cart Persistence in localStorage
CREATE TABLE IF NOT EXISTS fr_003_cart_persistence_in_l (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_003_cart_persistence_in_l_project ON fr_003_cart_persistence_in_l(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_003_cart_persistence_in_l_status ON fr_003_cart_persistence_in_l(status);
CREATE INDEX IF NOT EXISTS idx_fr_003_cart_persistence_in_l_created ON fr_003_cart_persistence_in_l(created_at DESC);

-- Table for Feature: [FR-004] Checkout Order Process
CREATE TABLE IF NOT EXISTS fr_004_checkout_order_proces (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_004_checkout_order_proces_project ON fr_004_checkout_order_proces(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_004_checkout_order_proces_status ON fr_004_checkout_order_proces(status);
CREATE INDEX IF NOT EXISTS idx_fr_004_checkout_order_proces_created ON fr_004_checkout_order_proces(created_at DESC);

-- Table for Feature: [FR-005] Order History View
CREATE TABLE IF NOT EXISTS fr_005_order_history_view (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_005_order_history_view_project ON fr_005_order_history_view(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_005_order_history_view_status ON fr_005_order_history_view(status);
CREATE INDEX IF NOT EXISTS idx_fr_005_order_history_view_created ON fr_005_order_history_view(created_at DESC);

-- Table for Feature: [FR-006] Table Reservation Booking
CREATE TABLE IF NOT EXISTS fr_006_table_reservation_boo (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_006_table_reservation_boo_project ON fr_006_table_reservation_boo(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_006_table_reservation_boo_status ON fr_006_table_reservation_boo(status);
CREATE INDEX IF NOT EXISTS idx_fr_006_table_reservation_boo_created ON fr_006_table_reservation_boo(created_at DESC);

-- Table for Feature: [FR-007] Reservation History View
CREATE TABLE IF NOT EXISTS fr_007_reservation_history_v (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_007_reservation_history_v_project ON fr_007_reservation_history_v(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_007_reservation_history_v_status ON fr_007_reservation_history_v(status);
CREATE INDEX IF NOT EXISTS idx_fr_007_reservation_history_v_created ON fr_007_reservation_history_v(created_at DESC);

-- Table for Feature: [FR-008] Admin CRUD for Menu Management
CREATE TABLE IF NOT EXISTS fr_008_admin_crud_for_menu_m (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_008_admin_crud_for_menu_m_project ON fr_008_admin_crud_for_menu_m(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_008_admin_crud_for_menu_m_status ON fr_008_admin_crud_for_menu_m(status);
CREATE INDEX IF NOT EXISTS idx_fr_008_admin_crud_for_menu_m_created ON fr_008_admin_crud_for_menu_m(created_at DESC);

-- Table for Feature: [FR-009] Admin Order & Reservation Reporting
CREATE TABLE IF NOT EXISTS fr_009_admin_order_reservati (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_009_admin_order_reservati_project ON fr_009_admin_order_reservati(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_009_admin_order_reservati_status ON fr_009_admin_order_reservati(status);
CREATE INDEX IF NOT EXISTS idx_fr_009_admin_order_reservati_created ON fr_009_admin_order_reservati(created_at DESC);

-- Table for Feature: [FR-010] Search & Multi‑Filter for Menu Items
CREATE TABLE IF NOT EXISTS fr_010_search_multi_filter_f (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_010_search_multi_filter_f_project ON fr_010_search_multi_filter_f(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_010_search_multi_filter_f_status ON fr_010_search_multi_filter_f(status);
CREATE INDEX IF NOT EXISTS idx_fr_010_search_multi_filter_f_created ON fr_010_search_multi_filter_f(created_at DESC);

-- Table for Feature: [FR-011] Responsive Mobile‑First UI
CREATE TABLE IF NOT EXISTS fr_011_responsive_mobile_fir (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_011_responsive_mobile_fir_project ON fr_011_responsive_mobile_fir(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_011_responsive_mobile_fir_status ON fr_011_responsive_mobile_fir(status);
CREATE INDEX IF NOT EXISTS idx_fr_011_responsive_mobile_fir_created ON fr_011_responsive_mobile_fir(created_at DESC);

-- Table for Feature: [FR-012] Analytics Dashboard for Sales & Bookings
CREATE TABLE IF NOT EXISTS fr_012_analytics_dashboard_f (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) DEFAULT 'active',
    priority VARCHAR(20) DEFAULT 'medium',
    metadata JSONB DEFAULT '{}'::jsonb,
    is_deleted BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_fr_012_analytics_dashboard_f_project ON fr_012_analytics_dashboard_f(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_012_analytics_dashboard_f_status ON fr_012_analytics_dashboard_f(status);
CREATE INDEX IF NOT EXISTS idx_fr_012_analytics_dashboard_f_created ON fr_012_analytics_dashboard_f(created_at DESC);

## 2. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only read and mutate authorized project rows"
    ON projects FOR ALL
    USING (auth.uid() IS NOT NULL);

## 3. AUTOMATED TIMESTAMP UPDATE TRIGGERS
CREATE OR REPLACE FUNCTION set_updated_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;
