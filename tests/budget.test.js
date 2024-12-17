const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");
const Budget = require("../models/BudgetModel");

beforeAll(async () => {
  // Connect to the test database
  const url = process.env.MONGO_URI;
  await mongoose.connect(url);
});

afterAll(async () => {
  // Clean up the test database
  await mongoose.connection.close();
});

describe("Budget API", () => {
  let user_id = new mongoose.Types.ObjectId();
  let budgetId;

  it("should add a new budget", async () => {
    const response = await request(app)
      .post("/api/budgets")
      .send({
        user_id: user_id,
        category: "Groceries",
        total_amount: 500,
        period: "monthly",
        start_date: new Date(),
        end_date: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id");
    budgetId = response.body.data._id;
  });

  it("should get all budgets", async () => {
    const response = await request(app).get("/api/budgets");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it("should get a single budget", async () => {
    const response = await request(app).get(`/api/budgets/${budgetId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id", budgetId);
  });

  it("should update a budget", async () => {
    const response = await request(app)
      .put(`/api/budgets/${budgetId}`)
      .send({
        user_id: user_id,
        category: "Utilities",
        total_amount: 600,
        period: "monthly",
        start_date: new Date(),
        end_date: new Date(new Date().setMonth(new Date().getMonth() + 1)),
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("category", "Utilities");
  });

  it("should delete a budget", async () => {
    const response = await request(app).delete(`/api/budgets/${budgetId}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
