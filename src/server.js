const app = require('./app');
const env = require('./config/env');
const { connectDatabase } = require('./config/database');

async function startServer() {
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`TOOR TIRE backend running on port ${env.port} (${env.nodeEnv})`);
  });
}

startServer();
