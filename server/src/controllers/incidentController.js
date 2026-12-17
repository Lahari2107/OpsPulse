
const Incident = require('../models/Incident');
const asyncHandler = require('../utils/asyncHandler');
const HttpError = require('../utils/httpError');
const { STATUSES, SEVERITIES } = require('../utils/constants');

// POST /api/incidents
const createIncident = asyncHandler(async (req, res) => {
  // Pick fields explicitly. Never pass req.body straight in, or a client
  // could set status: 'closed' or write its own timeline.
  const { title, description, service, severity, reporter } = req.body;

  const incident = await Incident.create({
    title,
    description,
    service,
    severity,
    reporter,
    timeline: [{ to: 'open', note: 'Incident created' }],
  });

  res.status(201).json(incident);
});

// GET /api/incidents?status=open&severity=SEV1
const listIncidents = asyncHandler(async (req, res) => {
  const { status, severity } = req.query;
  const filter = {};

  // Validate status
  if (status) {
    if (!STATUSES.includes(status)) {
      throw new HttpError(400, 'status must be one of ' + STATUSES.join(', '));
    }
    filter.status = status;
  }

  // Validate severity
  if (severity) {
    if (!SEVERITIES.includes(severity)) {
      throw new HttpError(400, 'severity must be one of ' + SEVERITIES.join(', '));
    }
    filter.severity = severity;
  }

  const incidents = await Incident.find(filter).sort({ createdAt: -1 });
  res.json(incidents);
});

module.exports = { createIncident, listIncidents };