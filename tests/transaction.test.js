const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");
const Transaction = require("../models/TransactionModel");

beforeAll(async () => {
  // Connect to the test database
  const url = process.env.MONGO_URI;
  await mongoose.connect(url);
});

afterAll(async () => {
  // Clean up the test database
  await mongoose.connection.close();
});

describe("Transaction API", () => {
  let user_id = new mongoose.Types.ObjectId();
  let transactionId;

  it("should add a new transaction", async () => {
    const response = await request(app).post("/api/transactions").send({
      user_id: user_id,
      category: "Groceries",
      amount: 50,
      type: "Expense",
      description: "Weekly grocery shopping",
      date: new Date(),
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id");
    transactionId = response.body.data._id;
  });

  it("should get all transactions", async () => {
    const response = await request(app).get("/api/transactions");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it("should get a single transaction", async () => {
    const response = await request(app).get(
      `/api/transactions/${transactionId}`
    );

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id", transactionId);
  });

  it("should update a transaction", async () => {
    const response = await request(app)
      .put(`/api/transactions/${transactionId}`)
      .send({
        user_id: user_id,
        category: "Utilities",
        amount: 100,
        type: "Expense",
        description: "Monthly utility bills",
        date: new Date(),
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("category", "Utilities");
  });

  it("should delete a transaction", async () => {
    const response = await request(app).delete(
      `/api/transactions/${transactionId}`
    );

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
