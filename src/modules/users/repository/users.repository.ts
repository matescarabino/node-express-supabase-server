import { supabase } from 'libraries/loaders/supabase';
import { CreateUserData, User } from '../types';
import { Tables } from 'constants/tables';

const getAllUsers = async (): Promise<User[]> => {
  if (!supabase) throw new Error('Supabase client not initialized');
  const { data, error } = await supabase.from(Tables.USERS).select('*');
  if (error) throw error;
  return data as User[];
};

const getUserById = async (id: string): Promise<User | null> => {
  if (!supabase) throw new Error('Supabase client not initialized');
  const { data, error } = await supabase.from(Tables.USERS).select('*').eq('id', id).single();
  if (error && error.code !== 'PGRST116') throw error;
  return data as User | null;
};

const createUserSupabase = async (userData: CreateUserData): Promise<User> => {
  if (!supabase) throw new Error('Supabase client not initialized');
  const { data, error } = await supabase.from(Tables.USERS).insert([userData]).select().single();
  if (error) {
    console.error('Supabase error creating user:', error);
    throw error;
  }
  return data as User;
};

export default {
  getAllUsers,
  getUserById,
  createUserSupabase,
};
