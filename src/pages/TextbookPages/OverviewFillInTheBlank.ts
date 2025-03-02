import { Locator, Page, expect } from "@playwright/test";
import { TextbookPage } from "../textbookPage";
// prettier-ignore
export class OverviewFillInTheBlank extends TextbookPage {
  // Header & Section Number
  readonly headerText: Locator;
  readonly sectionNumber: Locator;

  // Message Box
  readonly supportMessageBox: Locator;
  readonly supportRunestoneButton: Locator;

  // Progress
  readonly progressStatus: Locator;
  readonly markAsCompleteButton: Locator;

  // Activity Containers
  readonly activity1Container: Locator;
  readonly activity2Container: Locator;
  readonly activity3Container: Locator;
  readonly activity4Container: Locator;

  // Activity 2.2.1 Fill in the Blank
  readonly activity1FillInput: Locator;
  readonly checkMeButton: Locator;
  readonly compareButton: Locator;
  readonly showSourceButton: Locator;
  readonly showPreTextButton: Locator;
  readonly activityText: Locator;

  // Activity 2.2.2 Fill in the Blank
  readonly activity2FillInput1: Locator;
  readonly activity2FillInput2: Locator;
  readonly checkMeButton2: Locator;
  readonly compareButton2: Locator;
  readonly showSourceButton2: Locator;
  readonly activity2Text: Locator;

  // Activity 2.2.3 Fill in the Blank
  readonly activity3FillInput: Locator;
  readonly checkMeButton3: Locator;
  readonly compareButton3: Locator;
  readonly showSourceButton3: Locator;
  readonly activity3Text: Locator;

  // Activity 2.2.4 Fill in the Blank
  readonly activity4FillInput: Locator;
  readonly checkMeButton4: Locator;
  readonly compareButton4: Locator;
  readonly showSourceButton4: Locator;
  readonly activity4Text: Locator;

  constructor(page: Page) {
    super(page);
    // Page Header & Section Number
    this.headerText = page.getByRole("heading", { name: "Fill in the Blank¶" });
    this.sectionNumber = page.getByText("2.2.", { exact: true });

    //  Activity Containers
    this.activity1Container = page.locator("#fill1512");
    this.activity2Container = page.locator("#fillDecVar1");
    this.activity3Container = page.locator("#fitb_casei");
    this.activity4Container = page.locator("#fitb_tolerance");

    // Activity 2.2.1 Locators
    this.activity1FillInput = this.activity1Container.getByRole("textbox", {name: "input area",});
    this.activityText = page.getByText("Activity: 2.2.1 Fill in the Blank");
    this.checkMeButton = this.activity1Container.getByRole("button", {name: "Check me",});
    this.compareButton = this.activity1Container.getByRole("button", {name: "Compare me",});
    this.showSourceButton = this.activity1Container.getByRole("button", {name: "Show Source",});
    this.showPreTextButton = this.activity1Container.getByRole("button", {name: "Show PreTeXt",});

    // Activity 2.2.2 Locators
    this.activity2FillInput1 = this.activity2Container.getByRole("textbox", {name: "input area",});
    this.activity2FillInput2 = this.activity2Container.getByRole("textbox", { name: "input area" }).nth(1);
    this.checkMeButton2 = this.activity2Container.getByRole("button", {name: "Check me",});
    this.compareButton2 = this.activity2Container.getByRole("button", {name: "Compare me",});
    this.showSourceButton2 = this.activity2Container.getByRole("button", {name: "Show Source",});
    this.activity2Text = page.getByText("Activity: 2.2.2 Fill in the Blank");

    // Activity 2.2.3 Locators
    this.activity3FillInput = this.activity3Container.getByRole("textbox", {name: "input area",});
    this.checkMeButton3 = this.activity3Container.getByRole("button", {name: "Check me",});
    this.compareButton3 = this.activity3Container.getByRole("button", {name: "Compare me",});
    this.showSourceButton3 = this.activity3Container.getByRole("button", {name: "Show Source",});
    this.activity3Text = page.getByText("Activity: 2.2.3 Fill in the Blank");

    // Activity 2.2.4 Locators
    this.activity4FillInput = this.activity4Container.getByRole("textbox", {name: "input area",});
    this.checkMeButton4 = this.activity4Container.getByRole("button", {name: "Check me",});
    this.compareButton4 = this.activity4Container.getByRole("button", {name: "Compare me",});
    this.showSourceButton4 = this.activity4Container.getByRole("button", {name: "Show Source",});
    this.activity4Text = page.getByText("Activity: 2.2.4 Fill in the Blank");

    // Support Message Box
    this.supportMessageBox = page.getByText("Before you keep reading...");
    this.supportRunestoneButton = page.getByRole("button", {name: "Support Runestone Academy Today",});

    // Progress Tracking
    this.progressStatus = page.getByText(/^You have attempted \d+ of 5/);
    this.markAsCompleteButton = page.getByRole("button", {name: "Mark as Complete",});
  }
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////

  // Chapter 2.2 Fill in the Blank - Navigate & Validate Elements
  async goToFillInTheBlankPage() {
    await this.page.goto("/ns/books/published/overview/Assessments/fitb.html");

    // Verify Page Header & Section Number
    await expect(this.headerText).toHaveText("Fill in the Blank¶");
    await expect(this.sectionNumber).toBeVisible();

    // Verify Progress Tracking
    await expect(this.progressStatus).toContainText("You have attempted");
    await expect(this.markAsCompleteButton).toBeVisible();
  }

  // Click "Check Me" button for a given activity
  async clickCheckMe(activityNumber: number) {
    await this.clickButton(
      activityNumber,
      [
        this.checkMeButton,
        this.checkMeButton2,
        this.checkMeButton3,
        this.checkMeButton4,
      ],
      "Check Me"
    );
  }

  // Click "Compare Me" button for a given activity
  async clickCompareMe(activityNumber: number) {
    await this.clickButton(
      activityNumber,
      [
        this.compareButton,
        this.compareButton2,
        this.compareButton3,
        this.compareButton4,
      ],
      "Compare Me"
    );
  }

  // Click "Show Source" button for a given activity
  async clickShowSource(activityNumber: number) {
    const showSourceButtons = [
      this.showSourceButton,
      this.showSourceButton2,
      this.showSourceButton3,
      this.showSourceButton4,
    ];
    await this.clickButton(
      activityNumber,
      showSourceButtons,
      "Show Source",
      true
    );
  }

  // Generic button click helper with visibility check
  private async clickButton(
    activityNumber: number,
    buttons: Locator[],
    buttonName: string,
    checkVisibility = false
  ) {
    const button = this.getValidatedLocator(
      activityNumber,
      buttons,
      `${buttonName} Button`
    );

    if (checkVisibility && !(await button.isVisible())) {
      throw new Error(
        `${buttonName} is not visible for Activity ${activityNumber}`
      );
    }

    await button.click();
  }

  // Click "Support Runestone Academy" button
  async clickSupportRunestone() {
    await this.supportRunestoneButton.click();
  }

  // Click "Mark as Complete" button
  async clickMarkAsComplete() {
    await this.markAsCompleteButton.click();
  }

  // Fill input fields for any activity
  async fillInput(activityNumber: number, input: string, secondInput?: string) {
    if (activityNumber === 2 && secondInput) {
      await this.activity2FillInput1.fill(input);
      await this.activity2FillInput2.fill(secondInput);
    } else {
      const fillInputs = [
        this.activity1FillInput,
        this.activity3FillInput,
        this.activity4FillInput,
      ];
      await this.getValidatedLocator(
        activityNumber,
        fillInputs,
        "Fill Input"
      ).fill(input);
    }
  }
  
  // Verify activity text for a given activity
  async verifyActivityText(activityNumber: number, expectedText: string) {
    const activityTexts = [
      this.activityText,
      this.activity2Text,
      this.activity3Text,
      this.activity4Text,
    ];
    await expect(
      this.getValidatedLocator(activityNumber, activityTexts, "Activity Text")
    ).toContainText(expectedText);
  }

  // Get the number of attempts made
  async getAttemptCount(): Promise<number> {
    const progressText = await this.progressStatus.textContent();
    return parseInt(progressText?.match(/\d+/)?.[0] ?? "0", 10);
  }

  // Validate activity number and return corresponding locator
  private getValidatedLocator(
    activityNumber: number,
    locators: Locator[],
    locatorType: string
  ): Locator {
    if (activityNumber < 1 || activityNumber > locators.length) {
      throw new Error(
        `Invalid activity number: ${activityNumber} for ${locatorType}`
      );
    }
    return locators[activityNumber - 1];
  }
}
