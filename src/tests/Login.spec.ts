import { test, expect } from "../fixtures/baseTest";
import { DataReader } from "@utils/dataReader";
import { logger } from "@utils/logger";

let csvData: any[] = [];     // <-- declare here

test.describe("Data Driven Login Tests", () => {

  test.beforeAll(async () => {
    csvData = await DataReader.readCSV("loginData.csv");
    console.log("Loaded CSV Data:", csvData);
  });

  test("Run login tests for all CSV rows", async ({ page, loginPage, dashboardPage }) => {

    for (const row of csvData) {   // now CSV visible here

      logger.info(`Executing login with: ${row.username}`);

      await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
      await loginPage.login(row.username, row.password);

      try {
        await expect(page).toHaveURL(/dashboard/);
        logger.info("Login successful");
        await dashboardPage.logout();
      } catch {
        await expect(page.locator(".oxd-alert-content-text"))
          .toHaveText("Invalid credentials");
        logger.info("Invalid credentials validated");
      }
    }
  });

});
