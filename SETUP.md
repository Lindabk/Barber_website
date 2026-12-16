# VIP Salon de Coiff - Setup Guide

This guide will help you configure the barbershop booking platform for production use.

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- Meta Developer account for WhatsApp (optional)

## Step 1: Supabase Configuration

### 1.1 Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign up
2. Create a new project
3. Wait for the project to be ready (2-3 minutes)

### 1.2 Get Your Supabase Credentials

1. Go to Project Settings > API
2. Copy the following values:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### 1.3 Run Database Migrations

The project includes pre-configured migrations in `supabase/migrations/`:

1. Go to the Supabase SQL Editor
2. Run the migration files in order:
   - `001_initial_schema.sql` - Creates all tables, indexes, and RLS policies
   - `003_seed_data.sql` - Seeds initial data (services, employees, etc.)

### 1.4 Create the Admin User

After running migrations, create your admin account:

1. Go to Authentication > Users
2. Click "Add User" > "Create New User"
3. Enter email and password
4. Click "Auto Confirm User"

Then, set the admin role in the SQL Editor:

```sql
-- Replace with your actual user UUID from the Users table
UPDATE public.profiles 
SET role = 'admin' 
WHERE id = 'YOUR_USER_UUID_HERE';
```

### 1.5 Configure Environment Variables

Create a `.env.local` file in the project root:

```env
# ============================================
# SUPABASE CONFIGURATION
# ============================================
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-or-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# ============================================
# WHATSAPP BUSINESS CLOUD API (OPTIONAL)
# ============================================
WHATSAPP_PHONE_NUMBER_ID=your-whatsapp-phone-number-id
WHATSAPP_ACCESS_TOKEN=your-whatsapp-access-token
WHATSAPP_BUSINESS_ACCOUNT_ID=your-whatsapp-business-account-id

# ============================================
# APPLICATION SETTINGS
# ============================================
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_LANGUAGE=fr
NEXT_PUBLIC_DEFAULT_CURRENCY=TND
NEXT_PUBLIC_TIMEZONE=Africa/Tunis

# ============================================
# OPTIONAL: GOOGLE MAPS API
# ============================================
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

## Step 2: WhatsApp Configuration (Optional)

### 2.1 Create a Meta Developer Account

1. Go to [https://developers.facebook.com](https://developers.facebook.com)
2. Create a new app
3. Select "Business" type

### 2.2 Add WhatsApp to Your App

1. In your app dashboard, click "Add Product"
2. Select "WhatsApp"
3. Follow the setup wizard

### 2.3 Get WhatsApp Credentials

1. Go to WhatsApp > Configuration
2. Copy:
   - Phone Number ID → `WHATSAPP_PHONE_NUMBER_ID`
   - Access Token → `WHATSAPP_ACCESS_TOKEN`
   - Business Account ID → `WHATSAPP_BUSINESS_ACCOUNT_ID`

### 2.4 Test Your WhatsApp Setup

The WhatsApp integration will only send notifications when:
- All credentials are configured
- The API is connected
- A booking is created, cancelled, or rescheduled

## Step 3: Install Dependencies

```bash
npm install
```

## Step 4: Run the Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the public website.

Visit `http://localhost:3000/auth/login` to access the admin dashboard.

## Step 5: Initial Configuration

### 5.1 Access the Admin Dashboard

1. Login with your admin credentials
2. Go to Settings > Business Profile
3. Update your business information:
   - Business name (French/Arabic)
   - Description (French/Arabic)
   - Slogan (French/Arabic)
   - Currency (default: TND)
   - Timezone (default: Africa/Tunis)

### 5.2 Configure Contact Information

Go to Settings > Contact:
- Phone number
- WhatsApp number
- Email (optional)
- Instagram link
- Facebook link (optional)
- Google Maps links

### 5.3 Configure Working Hours

Go to Settings > Working Hours:
- Set opening/closing times for each day
- Configure break times
- Disable closed days

### 5.4 Configure Booking Rules

Go to Settings > Booking Rules:
- Advance booking limits
- Cancellation deadline
- Deposit requirements
- Online booking toggle

### 5.5 Manage Services

Go to Services:
- Edit existing services from seed data
- Add new services
- Set prices and durations
- Assign to barbers

### 5.6 Manage Employees

Go to Employees:
- Add barber profiles
- Set specializations
- Configure working hours per employee
- Assign services to each barber

## Database Schema Overview

The following tables are created by the migrations:

### Core Tables
- `profiles` - User profiles with roles (customer, admin, employee)
- `barbershops` - Business information
- `business_settings` - Configuration settings

### Service Tables
- `service_categories` - Service categories (haircuts, beard, etc.)
- `services` - Individual services with prices and durations
- `employee_services` - Many-to-many relationship

### Employee Tables
- `employees` - Barber/staff profiles
- `working_hours` - Shop and employee working hours
- `blocked_slots` - Blocked time slots

### Booking Tables
- `customers` - Customer profiles with stats
- `appointments` - Booking records
- `appointment_services` - Services per appointment

### Content Tables
- `reviews` - Customer reviews
- `gallery_images` - Gallery photos
- `notifications` - WhatsApp notification log

## Row Level Security (RLS)

The database includes comprehensive RLS policies:

- **Public**: Can view active services, employees, working hours, approved reviews, gallery
- **Customers**: Can view own appointments and customer data
- **Admins**: Full access to all data
- **Employees**: Can view assigned appointments

## Current Limitations

### Requires Supabase Credentials
The application will not function without:
- Supabase project URL
- Supabase publishable key
- Supabase service role key

### Demo Data vs Real Data
Currently, the admin dashboard uses demo data. To connect to real data:

1. Configure Supabase credentials
2. Run migrations
3. Create admin user
4. The dashboard will automatically use real data

### WhatsApp Notifications
WhatsApp notifications will only work when:
- WhatsApp Cloud API credentials are configured
- The phone number is verified by Meta
- The API connection is successful

### File Uploads
Image uploads (gallery, employee photos) require:
- Supabase Storage bucket configuration
- Storage policies setup

## Production Deployment

### Vercel Deployment (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

```env
NEXT_PUBLIC_SUPABASE_URL=your-production-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-production-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-production-service-role-key
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## Troubleshooting

### Login Fails with "Access Denied"
- Ensure your user has role 'admin' or 'employee' in the profiles table
- Check that the profile was created for your auth user

### Middleware Redirects to Login
- Check that Supabase credentials are correct
- Ensure cookies are enabled in your browser
- Verify the session is being stored

### WhatsApp Not Sending
- Verify all WhatsApp credentials are set
- Check the phone number is verified in Meta
- Ensure the API connection status shows "Connected"

### Database Connection Errors
- Verify Supabase project URL is correct
- Check that the project is active (not paused)
- Ensure migrations have been run

## Support

For issues related to:
- **Supabase**: https://supabase.com/docs
- **Next.js**: https://nextjs.org/docs
- **WhatsApp API**: https://developers.facebook.com/docs/whatsapp

## Security Notes

- Never commit `.env.local` to version control
- Use different keys for development and production
- Rotate service role keys periodically
- Enable two-factor authentication on Supabase
- Review RLS policies before going live
