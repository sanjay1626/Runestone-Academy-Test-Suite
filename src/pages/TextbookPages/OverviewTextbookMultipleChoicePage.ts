import { Page, expect } from '@playwright/test';
import {generateUniqueUsername} from '../../utils/testRandom';
import { TextbookPage } from '../textbookPage';

export class OverviewTextbookMultipleChoicePage extends TextbookPage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  /////////////////////////////////////////////////////////
  // Locator Strings
  //Page heading and common content
  headingText = 'section#multiple-choice > h1';
  chapterOverview = 'section#multiple-choice p'
  sectionNumber = '//span[@class="section-number"]';
  checkMeButton = 'button[name="do answer"]';

  //Question 1
  q1PythonOption = "//input[@id='question1_1_opt_0']";
  q1JavaOption = "//input[@id='question1_1_opt_1']";
  q1COption = "//input[@id='question1_1_opt_2']";
  q1MLOption = "//input[@id='question1_1_opt_3']";
  q1Feedback = "//div[@id='question1_1_feedback']";

  //Question 2
  q2XIsNegative = '//input[@id="qce_1_opt_0"]';
  q2XIsZero = '//input[@id="qce_1_opt_1"]';
  q2XIsPositive = '//input[@id="qce_1_opt_2"]';
  q2Feedback = '//div[@id="qce_1_feedback"]';

  ///////////////////////////////////////////////////////
  //  Navigation methods

  async goToMultipleChoicePage(){
    // This method directly navigates to the Multiple Choice page and verifies that it displays
    // by checking the heading text, the section number, and the introduction text.
    // It does not check for the presence of individual questions.

    await this.page.goto('/ns/books/published/overview/Assessments/multiplechoice.html');
    await expect(this.page.locator(this.headingText)).toContainText('Multiple Choice');
    await expect(this.page.locator(this.sectionNumber)).toContainText('2.1');
    //await expect(this.page.locator(this.chapterOverview)).toContainText('It is also possible to embed simple questions into the text.  These');
    await expect(this.page.locator(this.chapterOverview).nth(0)).toContainText('It is also possible to embed simple questions into the text.  These');
    await expect(this.page.locator(this.chapterOverview).nth(0)).toContainText('questions provide a way for the students to check themselves as they go along.  The questions also provide feedback so that you can');
    await expect(this.page.locator(this.chapterOverview).nth(0)).toContainText('understand why an answer may or may not be correct.');
    await expect(this.page.locator(this.chapterOverview).nth(1)).toContainText('Check your understanding');


  }

  //////////////////////////////////////////////////////////////////////////////////
  // Question 1 methods

  async q1SelectPythonOption(){
    await this.page.click(this.q1PythonOption);
    await this.page.locator(this.checkMeButton).nth(0).click();
    await this.page.locator(this.q1Feedback).isVisible();
  }

  async q1SelectJavaOption(){
    await this.page.click(this.q1JavaOption);
    await this.page.locator(this.checkMeButton).nth(0).click();
    await this.page.locator(this.q1Feedback).isVisible();
  }

  async q1SelectCOption(){
    await this.page.click(this.q1COption);
    await this.page.locator(this.checkMeButton).nth(0).click();
    await this.page.locator(this.q1Feedback).isVisible();
  }

  async q1SelectMLOption(){
    await this.page.click(this.q1MLOption);
    await this.page.locator(this.checkMeButton).nth(0).click();
    await this.page.locator(this.q1Feedback).isVisible();
  }


  //////////////////////////////////////////////////////////////////////////////////
  // Question 2 methods

  async q2SelectNegative(){
    await this.page.locator(this.q2XIsNegative).click();
    await this.page.locator(this.checkMeButton).nth(1).click();
    await this.page.locator(this.q2Feedback).isVisible();
  }

  async q2SelectPositive(){
    await this.page.locator(this.q2XIsPositive).click();
    await this.page.locator(this.checkMeButton).nth(1).click();
    await this.page.locator(this.q2Feedback).isVisible();
  }
  
  

}


