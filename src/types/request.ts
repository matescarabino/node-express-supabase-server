/* eslint-disable @typescript-eslint/no-explicit-any */
import { type NextFunction, type Request, type Response } from 'express';
import { type ParamsDictionary, type Query } from 'express-serve-static-core';
import { User } from 'modules/users/types';

interface ResLocals {
  user: User;
}

export type TypedReqHandler<
  T extends {
    body?: any;
    query?: Query;
    params?: ParamsDictionary;
  } = {
    body: any;
    query: Query;
    params: ParamsDictionary;
  }
> = (
  req: Request<
    T['params'] extends ParamsDictionary ? T['params'] : ParamsDictionary,
    any,
    T['body'],
    T['query'] extends Query ? T['query'] : Query
  >,
  res: Response<any, ResLocals>,
  next: NextFunction
) => void;
