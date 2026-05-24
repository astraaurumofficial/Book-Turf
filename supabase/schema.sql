-- Create custom types
CREATE TYPE user_role AS ENUM ('player', 'owner', 'admin');

-- Create Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  phone_number TEXT,
  dob DATE,
  avatar_url TEXT,
  role user_role DEFAULT 'player',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON profiles FOR UPDATE USING (auth.uid() = id);

-- Create Turfs table
CREATE TABLE turfs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  lat NUMERIC NOT NULL,
  lng NUMERIC NOT NULL,
  image_url TEXT,
  description TEXT,
  amenities TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE turfs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Turfs are viewable by everyone." ON turfs FOR SELECT USING (true);
CREATE POLICY "Owners can insert their own turfs." ON turfs FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Owners can update their own turfs." ON turfs FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Owners can delete their own turfs." ON turfs FOR DELETE USING (auth.uid() = owner_id);

-- Create Bookings table
CREATE TABLE bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  turf_id UUID REFERENCES turfs(id) ON DELETE CASCADE NOT NULL,
  player_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  booking_date DATE NOT NULL,
  status TEXT DEFAULT 'confirmed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own bookings." ON bookings FOR SELECT USING (auth.uid() = player_id);
CREATE POLICY "Owners can view bookings for their turfs." ON bookings FOR SELECT USING (
  EXISTS (SELECT 1 FROM turfs WHERE turfs.id = bookings.turf_id AND turfs.owner_id = auth.uid())
);
CREATE POLICY "Users can insert their own bookings." ON bookings FOR INSERT WITH CHECK (auth.uid() = player_id);

-- Trigger to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    new.id, 
    new.raw_user_meta_data->>'full_name', 
    COALESCE((new.raw_user_meta_data->>'role')::user_role, 'player'::user_role)
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
