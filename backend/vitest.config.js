import { loadEnvFile } from "node:process";
import { defineConfig } from "vitest/config";

// Load the local database connection settings.
loadEnvFile(".env");

// The tests upload a lot of files, so they would hit the normal rate limit.
process.env.FILES_RATE_LIMIT = "1000";
process.env.LOGIN_RATE_LIMIT = "1000";

// Ensure automated tests use the test database.
process.env.DB_HOST = "127.0.0.1";
process.env.DB_NAME = "app_test";

export default defineConfig({
  test: {
    fileParallelism: false,
  },
});