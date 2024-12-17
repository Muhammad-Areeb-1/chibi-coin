const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");
const Notification = require("../models/NotificationModel");

beforeAll(async () => {
  // Connect to the test database
  const url = process.env.MONGO_URI;
  await mongoose.connect(url);
});

afterAll(async () => {
  // Clean up the test database
  await mongoose.connection.close();
});

describe("Notification API", () => {
  let user_id = new mongoose.Types.ObjectId();
  let notificationId;

  it("should add a new notification", async () => {
    const response = await request(app).post("/api/notifications").send({
      user_id: user_id,
      title: "New Message",
      message: "You have received a new message.",
      read: false,
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id");
    notificationId = response.body.data._id;
  });

  it("should get all notifications", async () => {
    const response = await request(app).get("/api/notifications");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it("should get a single notification", async () => {
    const response = await request(app).get(
      `/api/notifications/${notificationId}`
    );

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("_id", notificationId);
  });

  it("should update a notification", async () => {
    const response = await request(app)
      .put(`/api/notifications/${notificationId}`)
      .send({
        user_id: user_id,
        title: "Updated Message",
        message: "Your message has been updated.",
        read: true,
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("title", "Updated Message");
  });

  it("should delete a notification", async () => {
    const response = await request(app).delete(
      `/api/notifications/${notificationId}`
    );

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
