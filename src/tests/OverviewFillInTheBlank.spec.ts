import { test, expect } from "@playwright/test";
import { SignUpPage } from "../pages/signupPage";
import { OverviewFillInTheBlank } from "../../src/pages/TextbookPages/OverviewFillInTheBlank";
import { text } from "stream/consumers";

//Go to main page, sign up, go to fill in the blank page
test.beforeEach(async ({ page }) => {
  console.log(`Running ${test.info().title}`);
  await page.goto("/");
  let signUpPage = new SignUpPage(page);
  let textbookPage = new OverviewFillInTheBlank(page);
  await signUpPage.signUpRandomUserForOverview();
  await textbookPage.goToFillInTheBlankPage();
});

test("Goto Fill in the Blank page and verify all funcitonal elements are visibile", async ({
  page,
}) => {
  const textbookPage = new OverviewFillInTheBlank(page);
  // Go to the Fill in the Blank page
  await textbookPage.goToFillInTheBlankPage();
  // Verify PreText button visibility
  await expect(textbookPage.showPreTextButton).toBeVisible();
  // Verify Progress title visibility
  await expect(textbookPage.progressStatus).toBeVisible();
  // Verify Mark Complete button visibility
  await expect(textbookPage.markAsCompleteButton).toBeVisible();
});

test("Fill in Activity 2.2.1 with '10' and verify Correct message", async ({
  page,
}) => {
  let textbookPage = new OverviewFillInTheBlank(page);
  await textbookPage.activityText.waitFor({ timeout: 7000 });
  await expect(textbookPage.activityText).toBeVisible();
  // Fill in the blank with "10"
  await textbookPage.fillInput(1, "10");

  // Click "Check Me" button
  await textbookPage.clickCheckMe(1);

  // Verify the "Correct" message appears
  await textbookPage.activity1Correct.waitFor({ timeout: 7000 });
  await expect(textbookPage.activity1Correct).toBeVisible();

  // Click "CompareMe" button
  await textbookPage.clickCompareMe(1);
  // Click the "X" button to close the Top Answer
  await textbookPage.closeTopAnswerModal();
  // Verify the Top Answer is not visible
  await expect(textbookPage.topAnswer).not.toBeVisible();

  // Click "Show Source" button
  await textbookPage.clickShowSource(1);
  await textbookPage.showSourceContent();
  await expect(textbookPage.sourceContent).not.toBeVisible();

  // Click "PreText" button
  await textbookPage.clickPreTextButton();
  await expect(textbookPage.preTextContent).not.toBeVisible();
});
// Verify the "Incorrect" message appears
test("Fill in Activity 2.2.1 with '10' and verify InCorrect message", async ({
  page,
}) => {
  let textbookPage = new OverviewFillInTheBlank(page);
  await textbookPage.activityText.waitFor({ timeout: 7000 });
  await expect(textbookPage.activityText).toBeVisible();
  // Fill in the blank with "10"
  await textbookPage.fillInput(1, "5");

  // Click "Check Me" button
  await textbookPage.clickCheckMe(1);

  // Verify the "Correct" message appears
  await textbookPage.activity1Wrong.waitFor({ timeout: 7000 });
  await expect(textbookPage.activity1Wrong).toBeVisible();
});
