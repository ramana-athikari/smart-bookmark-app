1. Project Description

    This is a Smart Bookmark Manager web app built with Next.js, allowing users to:
        => Log in using Google OAuth via Supabase Auth
        => Add and manage bookmarks (title + URL)
        => View bookmarks in real-time using Supabase Realtime
        => Inline form validation with error messages
    The app provides a smooth, responsive UI using Tailwind CSS.

2. Tech Stack

    Frontend: Next.js App Router
    Backend / Database: Supabase (Auth, Postgres DB, Realtime)
    Styling: Tailwind CSS

3. Challenges Faced

    => RLS not working initially - Row Level Security blocked data access.
    => OAuth redirects issues - Google login redirect failed on localhost
    => Realtime updates not firing - Subscriptions were not trigerring on data changes.

4. How I Solved Them

    => Enabled RLS policies for the bookmarks table with auth.uid() = user_id.
    => Added correct OAuth redirect URLs in Suphabase settings and in .env file.
    => Used supabase.from("bookmarks").on("Insert", ...).subscribe() properly to handle realtime updates in the UI.