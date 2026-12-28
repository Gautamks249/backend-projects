require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/db/db');

const startServer = async () => {
  try {
    await connectDB();

    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (err) {
    console.error('Server failed to start', err);
    process.exitCode = 1;
  }
};

startServer();
