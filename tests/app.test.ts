import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

describe('GET /api/v1/add', () => {
  it('should return the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 15 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '-10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -5 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/add').query({ b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are invalid', async () => {
    const invalid = await request.get('/api/v1/add').query({ a: 'foo', b: '5' });
    expect(invalid.statusCode).toEqual(400);
    expect(invalid.body).toEqual({ error: 'Invalid operands' });

    const empty = await request.get('/api/v1/add').query({ a: '', b: '5' });
    expect(empty.statusCode).toEqual(400);
    expect(empty.body).toEqual({ error: 'Invalid operands' });
  });
});

describe('GET /api/v1/subtract', () => {
  it('should return the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '-10', b: '-5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -5 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are invalid', async () => {
    const invalid = await request.get('/api/v1/subtract').query({ a: '10', b: 'foo' });
    expect(invalid.statusCode).toEqual(400);
    expect(invalid.body).toEqual({ error: 'Invalid operands' });

    const empty = await request.get('/api/v1/subtract').query({ a: '10', b: '' });
    expect(empty.statusCode).toEqual(400);
    expect(empty.body).toEqual({ error: 'Invalid operands' });
  });
});

describe('GET /api/v1/multiply', () => {
  it('should return the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 50 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '-10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -50 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/multiply');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are invalid', async () => {
    const invalid = await request.get('/api/v1/multiply').query({ a: '10', b: 'foo' });
    expect(invalid.statusCode).toEqual(400);
    expect(invalid.body).toEqual({ error: 'Invalid operands' });

    const empty = await request.get('/api/v1/multiply').query({ a: '', b: '10' });
    expect(empty.statusCode).toEqual(400);
    expect(empty.body).toEqual({ error: 'Invalid operands' });
  });
});

describe('GET /api/v1/divide', () => {
  it('should return the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 2 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '-10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -2 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/divide').query({ b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are invalid', async () => {
    const invalid = await request.get('/api/v1/divide').query({ a: 'foo', b: '5' });
    expect(invalid.statusCode).toEqual(400);
    expect(invalid.body).toEqual({ error: 'Invalid operands' });

    const empty = await request.get('/api/v1/divide').query({ a: '10', b: '' });
    expect(empty.statusCode).toEqual(400);
    expect(empty.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '0' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });
});
