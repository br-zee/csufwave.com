import { createClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/private';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '$env/static/private';

// use for build
export const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_SECRET_KEY);

// use for localhost dev testing
// export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
