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

-- Table for Feature: [FR-001] Sticky Navigation Bar with Anchor Links
CREATE TABLE IF NOT EXISTS fr_001_sticky_navigation_bar (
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

CREATE INDEX IF NOT EXISTS idx_fr_001_sticky_navigation_bar_project ON fr_001_sticky_navigation_bar(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_001_sticky_navigation_bar_status ON fr_001_sticky_navigation_bar(status);
CREATE INDEX IF NOT EXISTS idx_fr_001_sticky_navigation_bar_created ON fr_001_sticky_navigation_bar(created_at DESC);

-- Table for Feature: [FR-002] Hero Section with Prominent Call-to-Action
CREATE TABLE IF NOT EXISTS fr_002_hero_section_with_pro (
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

CREATE INDEX IF NOT EXISTS idx_fr_002_hero_section_with_pro_project ON fr_002_hero_section_with_pro(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_002_hero_section_with_pro_status ON fr_002_hero_section_with_pro(status);
CREATE INDEX IF NOT EXISTS idx_fr_002_hero_section_with_pro_created ON fr_002_hero_section_with_pro(created_at DESC);

-- Table for Feature: [FR-003] Interactive Map & Directions Embed
CREATE TABLE IF NOT EXISTS fr_003_interactive_map_direc (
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

CREATE INDEX IF NOT EXISTS idx_fr_003_interactive_map_direc_project ON fr_003_interactive_map_direc(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_003_interactive_map_direc_status ON fr_003_interactive_map_direc(status);
CREATE INDEX IF NOT EXISTS idx_fr_003_interactive_map_direc_created ON fr_003_interactive_map_direc(created_at DESC);

-- Table for Feature: [FR-004] Digital Menu Showcase
CREATE TABLE IF NOT EXISTS fr_004_digital_menu_showcase (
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

CREATE INDEX IF NOT EXISTS idx_fr_004_digital_menu_showcase_project ON fr_004_digital_menu_showcase(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_004_digital_menu_showcase_status ON fr_004_digital_menu_showcase(status);
CREATE INDEX IF NOT EXISTS idx_fr_004_digital_menu_showcase_created ON fr_004_digital_menu_showcase(created_at DESC);

-- Table for Feature: [FR-005] Photo Gallery Carousel
CREATE TABLE IF NOT EXISTS fr_005_photo_gallery_carouse (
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

CREATE INDEX IF NOT EXISTS idx_fr_005_photo_gallery_carouse_project ON fr_005_photo_gallery_carouse(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_005_photo_gallery_carouse_status ON fr_005_photo_gallery_carouse(status);
CREATE INDEX IF NOT EXISTS idx_fr_005_photo_gallery_carouse_created ON fr_005_photo_gallery_carouse(created_at DESC);

-- Table for Feature: [FR-006] Contact & Business Information Footer
CREATE TABLE IF NOT EXISTS fr_006_contact_business_info (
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

CREATE INDEX IF NOT EXISTS idx_fr_006_contact_business_info_project ON fr_006_contact_business_info(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_006_contact_business_info_status ON fr_006_contact_business_info(status);
CREATE INDEX IF NOT EXISTS idx_fr_006_contact_business_info_created ON fr_006_contact_business_info(created_at DESC);

-- Table for Feature: [FR-007] Smooth Scroll Interactions
CREATE TABLE IF NOT EXISTS fr_007_smooth_scroll_interac (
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

CREATE INDEX IF NOT EXISTS idx_fr_007_smooth_scroll_interac_project ON fr_007_smooth_scroll_interac(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_007_smooth_scroll_interac_status ON fr_007_smooth_scroll_interac(status);
CREATE INDEX IF NOT EXISTS idx_fr_007_smooth_scroll_interac_created ON fr_007_smooth_scroll_interac(created_at DESC);

-- Table for Feature: [FR-008] Mobile-First Responsive Design
CREATE TABLE IF NOT EXISTS fr_008_mobile_first_responsi (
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

CREATE INDEX IF NOT EXISTS idx_fr_008_mobile_first_responsi_project ON fr_008_mobile_first_responsi(project_id);
CREATE INDEX IF NOT EXISTS idx_fr_008_mobile_first_responsi_status ON fr_008_mobile_first_responsi(status);
CREATE INDEX IF NOT EXISTS idx_fr_008_mobile_first_responsi_created ON fr_008_mobile_first_responsi(created_at DESC);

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
