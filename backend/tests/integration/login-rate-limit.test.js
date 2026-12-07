import { beforeEach, describe, expect, test, vi } from "vitest";

vi.hoisted(() => {
  process.env.LOGIN_RATE_LIMIT = "3";
});

import request from "supertest";
import app from "../../src/app.js";
import { resetDatabase } from "../helpers/database.js";

beforeEach(async () => {
  await resetDatabase();
});

function attemptLogin() {
  return request(app)
    .post("/api/auth/login")
    .send({
      email: "test@example.com",
      password: "WrongPassword123",
    });
}

describe("rate limiting POST /api/auth/login", () => {
  test("blocks the fourth login attempt in a minute", async () => {
    for (let i = 0; i < 3; i++) {
      const res = await attemptLogin();

      expect(res.status).toBe(401);
    }

    const res = await attemptLogin();

    expect(res.status).toBe(429);
    expect(res.body).toEqual({
      error: "Too many login attempts. Please try again later.",
    });
  });
});