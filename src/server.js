const express = require('express');
const cors = require('cors');
require('dotenv').config();

const schedulerRoutes = require('./routes/schedulerRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', schedulerRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// This will catch the error that is making the server close
process.on('uncaughtException', (err) => {
    console.error('SERVER CRASHED! Error details:');
    console.error(err.stack);
    process.exit(1);
});