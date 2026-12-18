
const request = require('supertest');
const app = require('../src/app');

describe('security middleware', () => {
  test('sets helmet security headers', async () => {
    const res = await request(app).get('/api/health');

    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });
});
