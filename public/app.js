//import dotenv
import 'dotenv/config';
console.log(process.env.SUPABASE_URL);
console.log(process.env.SUPABASE_ANON_KEY);

// initialize supabase client

const { createClient } = supabase;

const 