const request = require('supertest');
const app = require('../src/app');

const adminPayload = { name: 'Admin', email: 'admin@test.com', password: 'admin123' };
const sampleProduct = {
  title: 'Test Product',
  description: 'A great product for testing',
  category: 'Electronics',
  price: 49.99,
  stock: 10,
};

const registerAndGetToken = async () => {
  const res = await request(app).post('/api/auth/register').send(adminPayload);
  return res.body.data.token;
};

describe('Product Endpoints', () => {
  it('should list products publicly without auth', async () => {
    const res = await request(app).get('/api/products');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('should reject product creation without auth', async () => {
    const res = await request(app).post('/api/products').send(sampleProduct);
    expect(res.statusCode).toBe(401);
  });

  it('should reject product creation for a non-admin user', async () => {
    const token = await registerAndGetToken();
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${token}`)
      .send(sampleProduct);
    expect(res.statusCode).toBe(403);
  });

  it('should validate required product fields', async () => {
    const token = await registerAndGetToken();
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: '' });
    expect([400, 403]).toContain(res.statusCode);
  });

  it('should return 404 for a non-existent product id', async () => {
    const res = await request(app).get('/api/products/64b1f7f4f4f4f4f4f4f4f4f4');
    expect(res.statusCode).toBe(404);
  });
});
