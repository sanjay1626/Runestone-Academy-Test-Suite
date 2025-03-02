import { Page, expect } from '@playwright/test';
import { TextbookPage } from '../textbookPage';

export class OverviewShortAnswerPage extends TextbookPage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

//  Page element selectors
//Page heading and common content
private headingText = "section#short-answer > h1";
private sectionNumber = "span.section-number";


//  Navigation methods

   async goToShortAnswerPage(){
    await this.page.goto('/ns/books/published/overview/Assessments/shortanswer.html');
    await expect(this.page.locator(this.headingText)).toContainText('Short Answer');
    await expect(this.page.locator(this.sectionNumber)).toContainText('2.6');
   
   /*  could improve this method by adding more page elements?:
      shorta1 textarea
      shorta1 save button
      show source button
      show pretext button
      shortattach1 textarea
      shortattach1 save button
      choose file button

    //await expect(this.page.locator(this.chapterOverview)).toContainText('It is also possible to embed simple questions into the text.  These');
    await expect(this.page.locator(this.chapterOverview).nth(0)).toContainText('It is also possible to embed simple questions into the text.  These');
    await expect(this.page.locator(this.chapterOverview).nth(0)).toContainText('questions provide a way for the students to check themselves as they go along.  The questions also provide feedback so that you can');
    await expect(this.page.locator(this.chapterOverview).nth(0)).toContainText('understand why an answer may or may not be correct.');
    await expect(this.page.locator(this.chapterOverview).nth(1)).toContainText('Check your understanding');
*/

  }
}