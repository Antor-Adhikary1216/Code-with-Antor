import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../src/app.js";

describe("API application", () => {
  it("reports service health", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.status).toBe("ok");
    expect(response.body.services).toHaveProperty("database");
    expect(response.body.services).toHaveProperty("firebaseAdmin");
    expect(response.body.services).toHaveProperty("emailVerification");
  });

  it("returns a clear message for unknown routes", async () => {
    const response = await request(app).get("/api/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body.message).toContain("Route not found");
  });

  it("validates contact messages before using the database", async () => {
    const response = await request(app).post("/api/contact").send({
      name: "A",
      email: "not-an-email",
      subject: "",
      message: "short",
    });

    expect(response.status).toBe(400);
    expect(response.body.errors).toHaveLength(4);
  });
});
