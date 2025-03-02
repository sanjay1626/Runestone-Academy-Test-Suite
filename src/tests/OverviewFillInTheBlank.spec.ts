import { test, expect } from "@playwright/test";
import { SignUpPage } from "../pages/signupPage";
import { OverviewFillInTheBlank } from "../../src/pages/TextbookPages/OverviewFillInTheBlank";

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
test("Fill in Activity 2.2.1 with '10' and verify Correct message", async ({
  page,
}) => {
  let textbookPage = new OverviewFillInTheBlank(page);
  await textbookPage.activity2Text.waitFor({ timeout: 7000 });
  await expect(textbookPage.activity2Text).toBeVisible();
  // Fill in the blank with "10"
  await textbookPage.fillInput(1, "10");

  // Click "Check Me" button
  await textbookPage.clickCheckMe(1);

  // Verify the "Correct" message appears
  await textbookPage.activity1Correct.waitFor({ timeout: 7000 });
  await expect(textbookPage.activity1Correct).toBeVisible();
});
