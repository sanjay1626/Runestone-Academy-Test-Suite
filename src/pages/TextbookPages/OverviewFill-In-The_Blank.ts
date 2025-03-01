import { Locator, Page, expect } from "@playwright/test";
import { TextbookPage } from "../textbookPage";

export class OverviewActiveCodeExampleInPython extends TextbookPage {
  readonly headerText: Locator;
  readonly textFillInTheBlank: Locator;
  readonly activityText: Locator;
  readonly checkMeButton: Locator;
  readonly compareButton: Locator;
  readonly showSourceButton: Locator;

  constructor(page: Page) {
    super(page);

    // Locators with best practices applied
    this.headerText = page.getByRole("heading", { name: "Fill in the Blank¶" });
    this.textFillInTheBlank = page
      .locator("#fill1512")
      .getByRole("textbox", { name: "input area" });
    this.activityText = page.getByText("Activity: 2.2.1 Fill in the Blank");
    this.checkMeButton = page
      .locator("#fill1512")
      .getByRole("button", { name: "Check me" });
    this.compareButton = page
      .locator("#fill1512_bcomp")
      .getByRole("button", { name: "Compare me" });
    this.showSourceButton = page.locator("#question1_1_src_show");
  }

  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  // Activity 2.2.1 Fill in the Blank - Navigate & Validate Elements
  async goToFillInTheBlankPage() {
    await this.page.goto("/ns/books/published/overview/Assessments/fitb.html");
    // Verifications with Playwright best practices
    await expect(this.headerText).toHaveText("Fill in the Blank¶");
    await expect(this.activityText).toHaveText(
      "Activity: 2.2.1 Fill in the Blank"
    );
    await expect(this.textFillInTheBlank).toBeVisible();
    await expect(this.checkMeButton).toBeVisible();
    await expect(this.compareButton).toBeVisible();
    await expect(this.showSourceButton).toBeVisible();
  }
}
