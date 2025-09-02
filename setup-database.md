# Database Setup Options

## Current Issue
The Supabase database credentials in `.env.local` are not valid or the project may be inactive.

## Option 1: Update Supabase Credentials (Recommended)
1. Go to https://supabase.com/dashboard
2. Create a new project or access your existing one
3. Go to Settings > Database
4. Copy the connection string and update `.env.local`:
   ```
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
   DIRECT_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
   ```

## Option 2: Use Local SQLite (Development Only)
If you want to continue development locally without Supabase:
1. Update `prisma/schema.prisma` datasource to use SQLite
2. Run `npx prisma db push` to create local database
3. Run `npx prisma db seed` to populate with sample data

## Option 3: Create New Supabase Project
1. Visit https://supabase.com
2. Create a new project
3. Get the database URL from project settings
4. Update environment variables

Would you like me to help with any of these options?
