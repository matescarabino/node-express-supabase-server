import bodyParser from 'body-parser';
import paths from 'constants/paths';
import cors from 'cors';
import express from 'express';
import { handleError, invalidPathHandler } from 'libraries/middlewares/errorHandler';
import { defineUsersRoutes } from 'modules/users';

const expressLoader = () => {
  const app = express();
  const ENV = process.env.ENV || 'development';

  app.use(cors());
  app.use(bodyParser.json({ limit: '50mb' }));
  app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
  app.use(express.json());

  app.get(paths.base, (_req, res) => {
    res.status(200).send({
      message: `Server is up ✅ - Environment: ${ENV}`,
      data: undefined,
      error: false,
    });
  });

  // [start] Routes Configuration
  defineUsersRoutes(app);
  // [end] Routes Configuration

  app.use(invalidPathHandler);
  app.use(handleError);
  return app;
};

export { expressLoader };
