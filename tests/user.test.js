const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");
const User = require("../models/UserModel");

beforeAll(async () => {
  // Connect to the test database
  const url = process.env.MONGO_URI;
  await mongoose.connect(url);
});

afterAll(async () => {
  // Clean up the test database
  await mongoose.connection.close();
});

describe("User API", () => {
  let userId;

  it("should add a new user", async () => {
    const response = await request(app).post("/api/users").send({
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id");
    userId = response.body.data._id;
  });

  it("should get all users", async () => {
    const response = await request(app).get("/api/users");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it("should get a single user", async () => {
    const response = await request(app).get(`/api/users/${userId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id", userId);
  });

  it("should update a user", async () => {
    const response = await request(app).put(`/api/users/${userId}`).send({
      name: "Jane Doe",
      email: "jane@example.com",
      password: "password123",
    });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("name", "Jane Doe");
  });

  it("should delete a user", async () => {
    const response = await request(app).delete(`/api/users/${userId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
