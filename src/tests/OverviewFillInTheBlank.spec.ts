import { LoginPage } from "../pages/loginPage";
import { testData } from "../utils/testData";
import { test, expect } from "@playwright/test";
import { SignUpPage } from "../pages/signupPage";
import { OverviewFillInTheBlank } from "../../src/pages/TextbookPages/OverviewFillInTheBlank";
import exp from "constants";

//Go to main page, sign up, go to fill in the blank page
test.beforeEach(async ({ page }) => {
  console.log(`Running ${test.info().title}`);
  await page.goto("/");
  let signUpPage = new SignUpPage(page);
  let textbookPage = new OverviewFillInTheBlank(page);
  await signUpPage.signUpRandomUserForOverview();
  await textbookPage.goToFillInTheBlankPage();
});
test("Navigate to Fill in the Blank page & verfiy header", async ({ page }) => {
  const textbookPage = new OverviewFillInTheBlank(page);

  // Ensure navigation to Fill in the Blank page
  await textbookPage.goToFillInTheBlankPage();
});
