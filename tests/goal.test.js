const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");
const Goal = require("../models/GoalModel");

beforeAll(async () => {
  // Connect to the test database
  const url = process.env.MONGO_URI;
  await mongoose.connect(url);
});

afterAll(async () => {
  // Clean up the test database
  await mongoose.connection.close();
});

describe("Goal API", () => {
  let user_id = new mongoose.Types.ObjectId();
  let goalId;

  it("should add a new goal", async () => {
    const response = await request(app)
      .post("/api/goals")
      .send({
        user_id: user_id,
        title: "Save for a new laptop",
        target_amount: 1000,
        current_amount: 100,
        target_date: new Date(
          new Date().setFullYear(new Date().getFullYear() + 1)
        ),
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id");
    goalId = response.body.data._id;
  });

  it("should get all goals", async () => {
    const response = await request(app).get("/api/goals");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it("should get a single goal", async () => {
    const response = await request(app).get(`/api/goals/${goalId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id", goalId);
  });

  it("should update a goal", async () => {
    const response = await request(app)
      .put(`/api/goals/${goalId}`)
      .send({
        user_id: user_id,
        title: "Save for a new phone",
        target_amount: 800,
        current_amount: 200,
        target_date: new Date(
          new Date().setFullYear(new Date().getFullYear() + 1)
        ),
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("title", "Save for a new phone");
  });

  it("should delete a goal", async () => {
    const response = await request(app).delete(`/api/goals/${goalId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
