import { Request, Response } from 'express';

import userService from '../domain/users.service';

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();

    return res.status(200).json({
      error: false,
      message: 'Users found',
      data: users,
    });
  } catch (error) {
    console.error(`${req.method} ${req.originalUrl} Error - %o`, error);

    if (error instanceof Error) {
      return res.status(400).json({
        error: true,
        message: error.message,
      });
    }

    return res.status(400).json({
      error: true,
      message: 'An unexpected error occurred',
    });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const user = await userService.getUserById(id);

    return res.status(200).json({
      error: false,
      message: 'User found',
      data: user,
    });
  } catch (error) {
    console.error(`${req.method} ${req.originalUrl} Error - %o`, error);

    if (error instanceof Error) {
      return res.status(400).json({
        error: true,
        message: error.message,
      });
    }

    return res.status(400).json({
      error: true,
      message: 'An unexpected error occurred',
    });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, lastName, email } = req.body;

    const createdUser = await userService.createUser({ name, lastName, email });

    return res.status(201).json({
      error: false,
      message: 'User created successfully',
      data: createdUser,
    });
  } catch (error) {
    console.error(`${req.method} ${req.originalUrl} Error - %o`, error);

    if (error instanceof Error) {
      return res.status(400).json({
        error: true,
        message: error.message,
      });
    }

    return res.status(400).json({
      error: true,
      message: 'An unexpected error occurred',
    });
  }
};
