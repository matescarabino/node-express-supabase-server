import { notFound } from '@hapi/boom';

import userRepository from '../repository/users.repository';
import { Status } from '../types';

const getAllUsers = async () => {
  const users = await userRepository.getAllUsers();

  return users;
};

const getUserById = async (id: string) => {
  const user = await userRepository.getUserById(id);

  if (!user) {
    throw notFound('User not found');
  }

  return user;
};


const createUser = async (userData: { name: string; lastName: string; email: string }) => {
  try {
    const createdUser = await userRepository.createUserSupabase({
      ...userData,
      status: Status.ACTIVE,
    });
    return createdUser;
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message || 'Error creating user');
    }
    throw new Error('Error creating user');
  }
};

export default { getAllUsers, getUserById, createUser };
