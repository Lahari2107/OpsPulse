
const Incident = require('../models/Incident');
const asyncHandler = require('../utils/asyncHandler');
const HttpError = require('../utils/httpError');
const { STATUSES, SEVERITIES } = require('../utils/constants');
const { canTransition } = require('../utils/transitions');
// POST /api/incidents
// Turn [{_id:'open',count:2}] into
// {open:2, investigating:0, resolved:0, closed:0}

const toCounts = (rows, keys) =>
  keys.reduce((acc, key) => {
    const row = rows.find((r) => r._id === key);
    acc[key] = row ? row.count : 0;
    return acc;
  }, {});

  // GET /api/incidents/stats
const getStats = asyncHandler(async (req, res) => {
  const [statusRows, severityRows, resolutionRows] = await Promise.all([
    Incident.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),

    Incident.aggregate([
      { $group: { _id: '$severity', count: { $sum: 1 } } },
    ]),

    Incident.aggregate([
      { $match: { resolvedAt: { $ne: null } } },
      {
        $group: {
          _id: null,
          avgMs: {
            $avg: {
              $subtract: ['$resolvedAt', '$createdAt'],
            },
          },
        },
      },
    ]),
  ]);

  const byStatus = toCounts(statusRows, STATUSES);
  const bySeverity = toCounts(severityRows, SEVERITIES);

  const total = Object.values(byStatus).reduce((sum, n) => sum + n, 0);

  const avgResolutionMinutes = resolutionRows.length
    ? Math.round(resolutionRows[0].avgMs / 60000)
    : null;

  res.json({ total, byStatus, bySeverity, avgResolutionMinutes });
});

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

// GET /api/incidents?status=open&severity=SEV1&search=payment

const buildFilter = (query) => {
  const { status, severity, search } = query;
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

  // Validate and apply search
  if (search !== undefined && search !== '') {
    if (typeof search !== 'string') {
      throw new HttpError(400, 'search must be a string');
    }

    if (search.length > 100) {
      throw new HttpError(400, 'search must not exceed 100 characters');
    }

    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    filter.$or = [
      { title: { $regex: escapedSearch, $options: 'i' } },
      { service: { $regex: escapedSearch, $options: 'i' } },
    ];
  }

  return filter;
};

// GET /api/incidents?status=open&severity=SEV1&search=payment
const listIncidents = asyncHandler(async (req, res) => {
  const filter = buildFilter(req.query);

  const incidents = await Incident.find(filter).sort({ createdAt: -1 });

  res.json(incidents);
});



// Shared helper: fetch by id or throw 404.
// A malformed id throws a CastError, which errorHandler turns into a 400.
const findOr404 = async (id) => {
  const incident = await Incident.findById(id);
  if (!incident) throw new HttpError(404, 'Incident not found');
  return incident;
};

// GET /api/incidents/:id
const getIncident = asyncHandler(async (req, res) => {
  res.json(await findOr404(req.params.id));
});

// PUT /api/incidents/:id  (status is changed only via the status endpoint)
const updateIncident = asyncHandler(async (req, res) => {
  const incident = await findOr404(req.params.id);

  if (incident.status === 'closed') {
    throw new HttpError(409, 'Closed incidents cannot be edited');
  }

  const editable = ['title', 'description', 'service', 'severity', 'reporter'];
  editable.forEach((field) => {
    if (req.body[field] !== undefined) incident[field] = req.body[field];
  });

  await incident.save(); // save() runs the schema validators
  res.json(incident);
});

// DELETE /api/incidents/:id
const deleteIncident = asyncHandler(async (req, res) => {
  const incident = await findOr404(req.params.id);
  await incident.deleteOne();
  res.status(204).send();
});

// PATCH /api/incidents/:id/status
// body: { status, note }
const changeStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;

  if (!STATUSES.includes(status)) {
    throw new HttpError(400, 'status must be one of ' + STATUSES.join(', '));
  }

  const incident = await findOr404(req.params.id);

  if (!canTransition(incident.status, status)) {
    throw new HttpError(
      409,
      `Cannot move incident from ${incident.status} to ${status}`
    );
  }

  incident.timeline.push({
    from: incident.status,
    to: status,
    note: note || '',
  });

  incident.status = status;

  if (status === 'resolved') incident.resolvedAt = new Date();
  if (status === 'investigating') incident.resolvedAt = undefined;

  await incident.save();
  res.json(incident);
});

module.exports = {
  createIncident,
  listIncidents,
  getIncident,
  updateIncident,
  deleteIncident,
  changeStatus,
  getStats,
};