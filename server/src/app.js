const incidentRoutes = require('./routes/incidentRoutes');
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

app.use('/api/incidents', incidentRoutes);

app.use(notFound);     // must come after all routes
app.use(errorHandler); // must be last

module.exports = app;