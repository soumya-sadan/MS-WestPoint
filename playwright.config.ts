import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./src/tests",
  timeout: 30 * 1000,
  retries: 0,
  use: {
    headless: false,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
    viewport: { width: 1366, height: 768 },
    baseURL: "https://opensource-demo.orangehrmlive.com",
  },

  reporter: [
    ["html", { outputFolder: "reports/html-report", open: "never" }],
  ],
});


