import zod, { nativeEnum } from 'zod';
import { Status } from '../types';

export const getAllUsersQuerySchema = zod.object({
  status: nativeEnum(Status).optional(),
});

export const getAllUsersSchema = zod.object({
  query: getAllUsersQuerySchema,
});

export type GetAllUsersReq = zod.infer<typeof getAllUsersSchema>;

export const usersSchema = zod
  .object({
    name: zod.string({ required_error: 'Name is required' }).min(1),
    lastName: zod.string({ required_error: 'Last name is required' }).min(1),
    email: zod.string({ required_error: 'Email is required' }).email("Invalid email"),
    status: nativeEnum(Status).optional(),
  })
  .strict();


