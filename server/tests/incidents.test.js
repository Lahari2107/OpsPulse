
require('dotenv').config();

const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../src/app');
const Incident = require('../src/models/Incident');

const valid = {
  title: 'API latency spike',
  description: 'p95 above 2s',
  service: 'payments-api',
  severity: 'SEV2',
  reporter: 'Lahari',
};

const create = (body = valid) =>
  request(app).post('/api/incidents').send(body);

const setStatus = (id, status) =>
  request(app).patch(`/api/incidents/${id}/status`).send({ status });

beforeAll(async () => {
  const uri = process.env.MONGODB_URI_TEST;

  // Safety guard: never run tests on the real database.
  if (!uri || uri === process.env.MONGODB_URI) {
    throw new Error('Set MONGODB_URI_TEST to a separate database in .env');
  }

  await mongoose.connect(uri);
});

beforeEach(async () => {
  await Incident.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
});

describe('POST /api/incidents', () => {
  test('creates an open incident with one timeline entry', async () => {
    const res = await create();

    expect(res.status).toBe(201);
    expect(res.body.status).toBe('open');
    expect(res.body.timeline).toHaveLength(1);
  });

  test('rejects invalid input with field errors', async () => {
    const res = await create({
      ...valid,
      title: 'hi',
      severity: 'SEV9',
    });

    expect(res.status).toBe(400);

    const fields = res.body.errors.map((e) => e.field);

    expect(fields).toEqual(
      expect.arrayContaining(['title', 'severity'])
    );
  });

  test('ignores a status sent by the client', async () => {
    const res = await create({ ...valid, status: 'closed' });

    expect(res.body.status).toBe('open');
  });
});

describe('GET /api/incidents/:id', () => {
  test('returns 400 for a malformed id', async () => {
    const res = await request(app).get('/api/incidents/abc');

    expect(res.status).toBe(400);
  });

  test('returns 404 for a well-formed id that does not exist', async () => {
    const id = new mongoose.Types.ObjectId();

    const res = await request(app).get(`/api/incidents/${id}`);

    expect(res.status).toBe(404);
  });
});

describe('PATCH /api/incidents/:id/status', () => {
  test('moves through a valid transition and records it', async () => {
    const { body } = await create();

    const res = await setStatus(body._id, 'investigating');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('investigating');
    expect(res.body.timeline).toHaveLength(2);
  });

  test('rejects an illegal transition with 409', async () => {
    const { body } = await create();

    const res = await setStatus(body._id, 'closed');

    expect(res.status).toBe(409);
  });

  test('sets resolvedAt when resolved', async () => {
    const { body } = await create();

    await setStatus(body._id, 'investigating');

    const res = await setStatus(body._id, 'resolved');

    expect(res.body.resolvedAt).toBeDefined();
  });

  test('closed incidents cannot be edited', async () => {
    const { body } = await create();

    await setStatus(body._id, 'investigating');
    await setStatus(body._id, 'resolved');
    await setStatus(body._id, 'closed');

    const res = await request(app)
      .put(`/api/incidents/${body._id}`)
      .send({ severity: 'SEV1' });

    expect(res.status).toBe(409);
  });
});

describe('GET /api/incidents/stats', () => {
  test('counts incidents by status and severity', async () => {
    await create();
    await create({ ...valid, severity: 'SEV1' });

    const res = await request(app).get('/api/incidents/stats');

    expect(res.status).toBe(200);
    expect(res.body.total).toBe(2);
    expect(res.body.byStatus.open).toBe(2);
    expect(res.body.bySeverity.SEV1).toBe(1);
    expect(res.body.avgResolutionMinutes).toBeNull();
  });
});
