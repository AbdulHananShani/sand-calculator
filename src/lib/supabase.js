import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseService = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Null-safe so builds and previews without env vars degrade to "no posts"
// instead of crashing. Writes still require the service role key server-side.
export const supabase = supabaseUrl && supabaseAnon ? createClient(supabaseUrl, supabaseAnon) : null;
export const supabaseAdmin =
  supabaseUrl && (supabaseService || supabaseAnon)
    ? createClient(supabaseUrl, supabaseService || supabaseAnon)
    : null;
