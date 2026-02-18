-- Enable Row Level Security
alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;

-- PROFILES
create table profiles (
  id uuid references auth.users not null primary key,
  username text,
  avatar_url text,
  updated_at timestamp with time zone
);
alter table profiles enable row level security;
create policy "Public profiles are viewable by everyone." on profiles for select using ( true );
create policy "Users can insert their own profile." on profiles for insert with check ( auth.uid() = id );
create policy "Users can update own profile." on profiles for update using ( auth.uid() = id );

-- POSTS
create table posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table posts enable row level security;
create policy "Public posts are viewable by everyone." on posts for select using ( true );
create policy "Authenticated users can insert posts." on posts for insert with check ( auth.uid() = user_id );

-- LIKES
create table likes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) not null,
  post_id uuid references posts(id) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, post_id)
);
alter table likes enable row level security;
create policy "Public likes are viewable by everyone." on likes for select using ( true );
create policy "Authenticated users can insert likes." on likes for insert with check ( auth.uid() = user_id );
create policy "Authenticated users can delete likes." on likes for delete using ( auth.uid() = user_id );

-- Set up Realtime!
begin;
  drop publication if exists supabase_realtime;
  create publication supabase_realtime;
commit;
alter publication supabase_realtime add table posts;
alter publication supabase_realtime add table likes;
