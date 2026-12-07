import { beforeEach, describe, expect, test, vi } from "vitest";

// Runs before the imports below, so the app reads this limit when it starts.
vi.hoisted(() => {
  process.env.FILES_RATE_LIMIT = "3";
});

import request from "supertest";
import crypto from "node:crypto";

import app from "../../src/app.js";
import { resetDatabase } from "../helpers/database.js";

let token;

beforeEach(async () => {
  await resetDatabase();

  const email = `test-${crypto.randomUUID()}@example.com`;

  const user = await request(app)
    .post("/api/auth/register")
    .send({
      first_name: "John",
      last_name: "Smith",
      email,
      password: "Password123",
    });

  expect(user.status).toBe(201);

  token = user.body.token;
});

function uploadFile(filename) {
  return request(app)
    .post("/api/files")
    .set("Authorization", `Bearer ${token}`)
    .attach("files", "tests/fixtures/example.jpg", filename);
}

describe("rate limiting POST /api/files", () => {
  test("blocks the fourth upload in a minute", async () => {
    for (let i = 0; i < 3; i++) {
      const res = await uploadFile(`example-${i}.jpg`);

      expect(res.status).toBe(201);
    }

    const res = await uploadFile("example-4.jpg");

    expect(res.status).toBe(429);
    expect(res.body).toEqual({
      error: "Too many uploads. Please try again later.",
    });
  });

  test("still lets the files be read", async () => {
    const res = await request(app)
      .get("/api/files")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
  });
});