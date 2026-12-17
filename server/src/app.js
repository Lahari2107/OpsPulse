const express = require('express');
const cors = require('cors');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Incident routes will be mounted here in Cycle 3

app.use(notFound);     // must come after all routes
app.use(errorHandler); // must be last

module.exports = app;