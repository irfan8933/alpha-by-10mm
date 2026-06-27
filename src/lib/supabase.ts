import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://erdxdfurlaennzlbswsl.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_af2ar5-U1XmT-vrZcjRRdQ_lHs8sTi9';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
