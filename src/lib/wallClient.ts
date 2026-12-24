import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { WallNote } from './wall';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) {
    return null;
  }

  if (!client) {
    client = createClient(supabaseUrl!, supabaseAnonKey!);
  }

  return client;
}

type SupabaseWallRow = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};

function toWallNote(row: SupabaseWallRow): WallNote {
  return {
    id: row.id,
    name: row.name,
    text: row.message,
    createdAt: row.created_at,
    color: '#fff3bf',
  };
}

export async function loadSharedWallNotes(): Promise<WallNote[]> {
  const supabase = getClient();

  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from('wall_notes')
    .select('id, name, message, created_at')
    .order('created_at', { ascending: true });

  if (error || !data) {
    throw new Error(error?.message ?? 'Unable to load the shared Freedom Wall.');
  }

  return data.map(toWallNote);
}

export async function saveSharedWallNote(note: WallNote): Promise<WallNote> {
  const supabase = getClient();

  if (!supabase) {
    return note;
  }

  const { data, error } = await supabase
    .from('wall_notes')
    .insert({
      name: note.name,
      message: note.text,
    })
    .select('id, name, message, created_at')
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? 'Unable to post to the shared Freedom Wall.');
  }

  return toWallNote(data);
}
