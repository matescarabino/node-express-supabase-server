import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Tables } from 'constants/tables';

const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';

let supabase: SupabaseClient | null = null;

const supabaseLoader = async () => {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    throw new Error('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY/ANON_KEY are not defined in environment variables');
  }
  supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
  try {
    const { error } = await supabase.from(Tables.USERS).select('id').limit(1);
    if (error) throw error;
    console.log({
      level: 'info',
      message: '✅ Supabase Database connected',
      label: 'supabase',
    });
  } catch (error) {
    console.log({
      level: 'error',
      message: '🔴 Supabase Database connection error:',
      errorData: error,
      label: 'supabase',
    });
    throw error;
  }
};

export { supabaseLoader, supabase };
