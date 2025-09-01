import 'dotenv/config';

import loaders from './libraries/loaders';

const PORT = process.env.PORT || 3000;

const startApp = async () => {
  try {
    const { app } = await loaders();

    app.listen(PORT, () => {
      console.info(`🚀 Server started on port ${PORT}!`);
      console.info(`🔗 http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

void startApp();
