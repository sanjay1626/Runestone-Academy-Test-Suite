import { Page, expect } from '@playwright/test';
import { TextbookPage } from '../textbookPage';

export class OverviewShortAnswerPage extends TextbookPage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

//---Page Element Selectors

//Page heading and common content
private headingText = "section#short-answer > h1";
private sectionNumber = "span.section-number";

//Text areas and buttons
private textArea2_6_1 = '#shorta1_solution';
private textArea2_6_2 = '#shortattach1_solution';

private saveButton = '.btn-success';



//---Page Methods

//Navigation methods
   async goToShortAnswerPage(){
    await this.page.goto('/ns/books/published/overview/Assessments/shortanswer.html');
    await expect(this.page.locator(this.headingText)).toContainText('Short Answer');
    await expect(this.page.locator(this.sectionNumber)).toContainText('2.6')
  }
  
//Action methods
  async fillTextArea2_6_1(){
    await this.page.locator(this.textArea2_6_1).fill("Test input");
}
async fillTextArea2_6_2(){
  await this.page.locator(this.textArea2_6_2).fill("Test input");
}


async clickSaveButton2_6_1(){
  await this.page.locator(this.saveButton).nth(0).click();
}
async clickSaveButton2_6_2(){
  await this.page.locator(this.saveButton).nth(1).click();
}

    //---methods that could added in the future:
    // combine fill and save methods
    // remove focus in 2.6.1 and 2.6.2 text areas
    // getFeedbackMessage (for saved, not saved, and has been saved)

}