import { expressLoader } from './express';
import { supabaseLoader } from './supabase';

export const app = expressLoader();

export default async () => {
  await supabaseLoader();

  return { app };
};
