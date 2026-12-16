import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const table = import.meta.env.VITE_SUPABASE_QUESTIONS_TABLE;
const subjectColumn = import.meta.env.VITE_SUPABASE_SUBJECT_COLUMN;
const topicColumn = import.meta.env.VITE_SUPABASE_TOPIC_COLUMN;
const yearColumn = import.meta.env.VITE_SUPABASE_YEAR_COLUMN;
const client = url && anonKey ? createClient(url, anonKey) : null;

export const hasSupabaseConfig = () => Boolean(client && table && subjectColumn && topicColumn);

export async function fetchQuestions({ subject, topic, tab }) {
  if (!client || !table || !subjectColumn || !topicColumn) return [];
  let query = client.from(table).select('*');
  if (subject) query = query.eq(subjectColumn, subject);
  if (topic) query = query.eq(topicColumn, topic);
  if (tab === 'PYQs' && yearColumn) query = query.not(yearColumn, 'is', null);
  if (yearColumn) query = query.order(yearColumn, { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
}
