const request = require('supertest');
const app = require('../server');

describe('Auth Endpoints', () => {
  it('should register a new user successfully', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'Password123',
        firstName: 'Test',
        lastName: 'User',
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user).toHaveProperty('id');
    expect(res.body.user.email).toBe('test@example.com');
  });

  it('should not register a user with an existing email', async () => {
    // First, create a user
    await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test2@example.com',
        password: 'Password123',
        firstName: 'Test',
        lastName: 'User',
      });

    // Then, try to register with the same email
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test2@example.com',
        password: 'Password123',
        firstName: 'Test',
        lastName: 'User',
      });
    expect(res.statusCode).toEqual(409);
    expect(res.body).toHaveProperty('message', 'User already exists with this email');
  });

  it('should return a validation error for invalid data', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'not-an-email',
        password: '123',
        firstName: 'T',
        lastName: 'U',
      });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('message', 'Validation failed');
    expect(res.body.errors).toBeInstanceOf(Array);
    expect(res.body.errors).toContain('Valid email is required');
    expect(res.body.errors).toContain('Password must be at least 8 characters with 1 uppercase, 1 lowercase, and 1 number');
    expect(res.body.errors).toContain('First name must be at least 2 characters');
    expect(res.body.errors).toContain('Last name must be at least 2 characters');
  });
});
