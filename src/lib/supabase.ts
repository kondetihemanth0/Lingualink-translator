import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
);

export interface TranslationRow {
  id: string;
  source_text: string;
  translated_text: string;
  source_language: string;
  target_language: string;
  input_mode: string;
  created_at: string;
  user_id: string | null;
}

export async function saveTranslation(entry: {
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  inputMode: 'text' | 'voice';
}): Promise<TranslationRow> {
  const { data, error } = await supabase
    .from('translations')
    .insert({
      source_text: entry.sourceText,
      translated_text: entry.translatedText,
      source_language: entry.sourceLanguage,
      target_language: entry.targetLanguage,
      input_mode: entry.inputMode,
    })
    .select()
    .maybeSingle();

  if (error || !data) throw error ?? new Error('Translation was not saved');
  return data;
}

export async function fetchHistory(limit = 50): Promise<TranslationRow[]> {
  const { data, error } = await supabase
    .from('translations')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data ?? [];
}

export async function deleteTranslation(id: string): Promise<void> {
  const { error } = await supabase.from('translations').delete().eq('id', id);
  if (error) throw error;
}
