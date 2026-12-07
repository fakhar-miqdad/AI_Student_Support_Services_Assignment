import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export interface SupportRequest {
  id: string;
  student_name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export async function fetchSupportRequests(): Promise<SupportRequest[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('support_requests')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);
  if (error) throw error;
  return (data ?? []) as SupportRequest[];
}

export async function submitSupportRequest(input: {
  student_name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
}): Promise<void> {
  if (!supabase) throw new Error('Database not connected');
  const { error } = await supabase.from('support_requests').insert(input);
  if (error) throw error;
}
