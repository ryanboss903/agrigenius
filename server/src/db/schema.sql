-- Enable PostGIS and UUID extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS postgis;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_number VARCHAR(32) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  county VARCHAR(100),
  subcounty VARCHAR(100),
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  role VARCHAR(20) NOT NULL DEFAULT 'farmer' CHECK (role IN ('farmer', 'buyer', 'admin')),
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Produce Listings Table
CREATE TABLE IF NOT EXISTS produce_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  farmer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  crop_type VARCHAR(100) NOT NULL,
  variety VARCHAR(100),
  quantity NUMERIC(12, 2) NOT NULL,
  unit VARCHAR(30) NOT NULL CHECK (unit IN ('kg', 'bag_90kg', 'debe_20kg', 'gorogoro_2kg', 'crate')),
  asking_price_per_unit NUMERIC(12, 2) NOT NULL,
  grade VARCHAR(20),
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  county VARCHAR(100),
  available_from DATE,
  available_until DATE,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'sold', 'expired', 'cancelled')),
  geom GEOGRAPHY(Point, 4326),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Buyer Demands Table
CREATE TABLE IF NOT EXISTS buyer_demands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  crop_type VARCHAR(100) NOT NULL,
  min_quantity NUMERIC(12, 2) NOT NULL,
  max_quantity NUMERIC(12, 2) NOT NULL,
  target_price_per_unit NUMERIC(12, 2) NOT NULL,
  pickup_radius_km NUMERIC(8, 2),
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  required_by DATE,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'fulfilled', 'expired')),
  geom GEOGRAPHY(Point, 4326),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Price Observations Table
CREATE TABLE IF NOT EXISTS price_observations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  crop_type VARCHAR(100) NOT NULL,
  variety VARCHAR(100),
  grade VARCHAR(20),
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  county VARCHAR(100),
  price_per_kg NUMERIC(12, 2) NOT NULL,
  quantity NUMERIC(12, 2),
  source VARCHAR(30) NOT NULL CHECK (source IN ('farmer_listing', 'buyer_offer', 'completed_transaction')),
  observed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Spatial GiST Indexes for Fast PostGIS ST_DWithin and Radius Queries
CREATE INDEX IF NOT EXISTS idx_produce_listings_geom ON produce_listings USING GIST (geom);
CREATE INDEX IF NOT EXISTS idx_buyer_demands_geom ON buyer_demands USING GIST (geom);
CREATE INDEX IF NOT EXISTS idx_users_phone ON users (phone_number);
CREATE INDEX IF NOT EXISTS idx_produce_farmer ON produce_listings (farmer_id);
CREATE INDEX IF NOT EXISTS idx_demands_buyer ON buyer_demands (buyer_id);

-- Spatial Geometry Auto-populate Trigger Function
CREATE OR REPLACE FUNCTION update_spatial_geom()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.latitude IS NOT NULL AND NEW.longitude IS NOT NULL THEN
    NEW.geom := ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326)::geography;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply Triggers
DROP TRIGGER IF EXISTS trg_produce_geom ON produce_listings;
CREATE TRIGGER trg_produce_geom
  BEFORE INSERT OR UPDATE OF latitude, longitude ON produce_listings
  FOR EACH ROW
  EXECUTE FUNCTION update_spatial_geom();

DROP TRIGGER IF EXISTS trg_demand_geom ON buyer_demands;
CREATE TRIGGER trg_demand_geom
  BEFORE INSERT OR UPDATE OF latitude, longitude ON buyer_demands
  FOR EACH ROW
  EXECUTE FUNCTION update_spatial_geom();
