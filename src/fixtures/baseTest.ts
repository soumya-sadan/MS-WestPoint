import { test as base, chromium, Browser, Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

type MyFixtures = {
  browser: Browser;
  page: Page;
  loginPage: LoginPage;
  dashboardPage: DashboardPage;        // 👉 Add this
};

export const test = base.extend<MyFixtures>({
  browser: async ({}, use) => {
    const browser = await chromium.launch({
      headless: false,
    });
    await use(browser);
    await browser.close();
  },

  page: async ({ browser }, use) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: { dir: "test-results/videos" }
    });

    const page = await context.newPage();
    await use(page);
    await context.close();
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {      // 👉 Add this block
    await use(new DashboardPage(page));
  }
});

export { expect } from "@playwright/test";
