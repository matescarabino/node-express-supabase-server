import { Application, Router } from 'express';
import { getAllUsers, createUser, getUserById } from '../controller/users.controller';
import { usersSchema } from '../zod-validations';
import { validateBodyRequest, validateParamsRequest } from 'libraries/middlewares/zod-validations';
import { id} from 'libraries/middlewares/zod-validations/params';


export function defineUsersRoutes(expressApp: Application) {
  const router = Router();

  router.get('/', getAllUsers);

  router.post('/', validateBodyRequest(usersSchema), createUser);

  router.get('/:id', validateParamsRequest(id), getUserById);

  expressApp.use('/users', router);
}
