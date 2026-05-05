# Supabase Backend Setup

## 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready

## 2. Run Database Migration
1. Go to SQL Editor in your Supabase dashboard
2. Copy and run the contents of `supabase/migrations/001_initial_schema.sql`

## 3. Set Environment Variables
Create `.env` file in the root directory:
```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## 4. Deploy Edge Function
1. Install Supabase CLI: `npm install -g supabase`
2. Login: `supabase login`
3. Link project: `supabase link --project-ref your-project-id`
4. Set SMTP secrets:
   ```
   supabase secrets set SMTP_HOST=your_smtp_host
   supabase secrets set SMTP_PORT=587
   supabase secrets set SMTP_USER=your_smtp_username
   supabase secrets set SMTP_PASS=your_smtp_password
   supabase secrets set SMTP_FROM=your_email@example.com
   ```
5. Deploy function: `supabase functions deploy send-email`

## 5. Deploy to Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel settings
4. Deploy!

## SMTP Providers
- Gmail: smtp.gmail.com (use App Password)
- Outlook: smtp-mail.outlook.com
- SendGrid: smtp.sendgrid.net
