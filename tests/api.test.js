const request = require('supertest');
const app = require('../src/server'); // Import the server from the main file

describe('API Endpoints', () => {

  afterAll((done) => {
    // Close the server to ensure Jest can exit properly
    app.close(done); // Call server.close() to shut down the server after tests
  });

  let userId;

  // Test GET /api/users
  it('should fetch all users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(response.body.data).toBeInstanceOf(Array);
  });

  // Test POST /api/users
  it('should create a new user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ username: "newUser", name: 'New User' })
      .set('Content-Type', 'application/json');
    
    expect(response.status).toBe(201);
    expect(response.body.data).toHaveProperty('id');
    expect(response.body.data.name).toBe('New User');

    userId = response.body.data.id; // Save the ID of the created user
  });

  // Test GET /api/users/:id
  it('should fetch a single user by ID', async () => {
    const response = await request(app).get(`/api/users/${userId}`);
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveProperty('id', userId);
  });

  // Test PUT /api/users/:id
  it('should update an user', async () => {
    const response = await request(app)
      .put(`/api/users/${userId}`)
      .send({ name: 'Updated User' })
      .set('Content-Type', 'application/json');
    
    expect(response.status).toBe(200);
    expect(response.body.data.name).toBe('Updated User');

    // Fetch the user again to confirm the change was saved
    const getResponse = await request(app).get(`/api/users/${userId}`);
    expect(getResponse.body.data.name).toBe('Updated User');
  });

  // Test DELETE /api/users/:id
  it('should delete an user', async () => {
    const response = await request(app).delete(`/api/users/${userId}`);
    expect(response.status).toBe(204);

    // Confirm the user is deleted
    const getResponse = await request(app).get(`/api/users/${userId}`);
    expect(getResponse.status).toBe(404); // User should not be found
  });

  // Test that deleting a user never leads to a repeated ID
  it('should not reuse an existing ID after a delete', async () => {
    await request(app).delete('/api/users/1');
    const created = await request(app)
      .post('/api/users')
      .send({ username: 'anotherUser', name: 'Another User' });
    const list = await request(app).get('/api/users');
    const ids = list.body.data.map((user) => user.id);

    expect(created.status).toBe(201);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
