import { Locator, Page, expect } from "@playwright/test";
import { TextbookPage } from "../textbookPage";
// prettier-ignore
export class OverviewActiveCodeExampleInPython extends TextbookPage {
  
  readonly headerText: Locator;
  readonly sectionNumber: Locator;
  
  //Activity 2.2.1 Fill in the Blank
  readonly activity1FillInput: Locator;
  readonly checkMeButton: Locator;
  readonly compareButton: Locator;
  readonly showSourceButton: Locator;
  readonly showPreTextButton: Locator;
  readonly activityText: Locator;
  //Activity 2.2.2 Fill in the Blank
  readonly activity2FillInput1: Locator;
  readonly activity2FillInput2: Locator;
  readonly checkMeButton2: Locator;
  readonly compareButton2: Locator;
  readonly supportMessageBox: Locator;
  readonly supportRunestoneButton: Locator;
  readonly showSourceButton2: Locator
  readonly activity2Text: Locator;

  constructor(page: Page) {
    super(page);
    // Locators with best practices applied
    this.headerText = page.getByRole("heading", { name: "Fill in the Blank¶" });
    this.sectionNumber = page.getByText("2.2.", { exact: true }); //Verify the section number
    //Activity 2.2.1 Locators            
    this.activity1FillInput = page.locator("#fill1512").getByRole("textbox", { name: "input area" });
    this.activityText = page.getByText("Activity: 2.2.1 Fill in the Blank");
    this.checkMeButton = page.locator("#fill1512").getByRole("button", { name: "Check me" });
    this.compareButton = page.locator("#fill1512_bcomp").getByRole("button", { name: "Compare me" });
    this.showSourceButton = page.getByRole("button", { name: "Show Source" });
    this.showPreTextButton = page.getByRole("button", { name: "Show PreTeXt" });
    //Activity 2.2.2 Locators
    this.activity2FillInput1 = page.getByRole('textbox', { name: 'input area' }).nth(1);
    this.activity2FillInput2 = page.getByRole('textbox', { name: 'input area' }).nth(2);
    this.checkMeButton2 = page.getByRole('button', { name: 'Check me' }).nth(1);
    this.compareButton2 = page.getByRole('button', { name: 'Compare me' }).nth(1);
    this.activity2Text = page.getByText('Activity: 2.2.2 Fill in the Blank');
    this.supportMessageBox = page.getByText("Before you keep reading...");
    this.supportRunestoneButton = page.getByRole("button", { name: "Support Runestone Academy Today" });
    this.showSourceButton2 = page.getByRole("button", { name: "Show Source" }).nth(1);
    
    }

  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  // Chapter 2.2 Fill in the Blank - Navigate & Validate Elements
  async goToFillInTheBlankPage() {
    await this.page.goto("/ns/books/published/overview/Assessments/fitb.html");
    // Verify Page Header & Section number
    await expect(this.headerText).toHaveText("Fill in the Blank¶");
    await expect(this.sectionNumber).toHaveText("2.2.");
    // Verify Activity 2.2.1 Components
    await expect(this.activity1FillInput).toBeVisible();
    await expect(this.checkMeButton).toBeVisible();
    await expect(this.compareButton).toBeVisible();
    // Verify activity text
    await expect(this.activityText).toContainText("Activity: 2.2.1 Fill in the Blank"); //Used 'toContainText' in case of formatting difference
    // Verify "Show Source" and "Show PreText" buttons are visible
    await expect(this.showSourceButton).toBeVisible();
    await expect(this.showPreTextButton).toBeVisible();
    
   
  }
}
