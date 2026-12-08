import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    isolate: true,
    maxConcurrency: 1,
    maxWorkers: 1,
    minWorkers: 1,
    pool: "forks",
    poolOptions: {
      forks: {
        isolate: true,
        maxForks: 1,
        minForks: 1,
      },
    },
    sequence: {
      concurrent: false,
      hooks: "list",
    },
    // embedded-Postgres test files spin up initdb+postgres in beforeAll hooks; the
    // default 10s hookTimeout flakes under full-suite concurrency (TEC-56). 60s
    // covers cold initdb while staying far below any pathological hang.
    hookTimeout: 60000,
    setupFiles: ["./src/__tests__/setup-supertest.ts"],
  },
});
