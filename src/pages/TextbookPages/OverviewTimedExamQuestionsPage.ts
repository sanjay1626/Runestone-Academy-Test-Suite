import { Page, expect } from '@playwright/test';
import { TextbookPage } from '../textbookPage';

export class OverviewTimedExamQuestionsPage extends TextbookPage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async goToTimedExamQuestionsPage(){

    await this.page.goto('/ns/books/published/overview/Assessments/timed.html');
    await expect(this.page.locator(this.headingText)).toContainText('Timed Exam Questions');
    await expect(this.page.locator(this.sectionNumber)).toContainText('2.7')

  }

  //Locator Strings: Page heading and common content
  headingText = 'section#timed-exam-questions > h1';
  chapterOverview = 'section#timed-exam-questions p'
  sectionNumber = '//span[@class="section-number"]';

page1Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[1]/a";
page2Button = "#pageNums";
page3Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[3]/a";
page4Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[4]/a";
page5Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[5]/a";
page6Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[6]/a";
page7Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[7]/a";

nextButton = "#next";
prevButton = "#timed_Test > div:nth-child(1) > ul:nth-child(1) > li:nth-child(1) > button:nth-child(1)";
timerDisplay = "#timed1-output";
startButton = "#start";
pauseButton = "#pause";
resumeButton = "#pause";
showSourceButton = "#timed1_src_show";
sourceAnswerBlock = ".highlight > pre:nth-child(1)";
hideSourceButton = "#timed1_src_hide";
flagQuestionButton = "#flag";
unflagQuestionButton = "#flag";
resetButton = "button.drag-button:nth-child(2)";
finishExamButton = "#finish";
markAsCompletedButton = "#completionButton";
previousSectionButton = "#relations-prev > a:nth-child(1)";
nextSectionButton = "#relations-next > a:nth-child(1)";

//Question 1
q1OptionA = "#questiontimed1_1_opt_0";
q1OptionB = "#questiontimed1_1_opt_1";
q1OptionC = "#questiontimed1_1_opt_2";
q1OptionD = "#questiontimed1_1_opt_3";
q1OptionE = "#questiontimed1_1_opt_4";
q1Feedback = "#question1_1_feedback";

//Question 2
correctCell1 = "th.head:nth-child(1)";
correctCell2 = "th.head:nth-child(4)";
correctCell3 = "td.clickable:nth-child(3)";
correctCell4 = "td.clickable:nth-child(4)";

//Question 3
q3DragToAnswerABlock = "#dnd2dnd2_drag1";
q3DragToAnswerBBlock = "#dnd2dnd2_drag2";
q3DragToAnswerCBlock = "#dnd2dnd2_drag3";
q3AnswerADrop = "span.draggable-drop:nth-child(1)";
q3AnswerBDrop = "span.draggable-drop:nth-child(2)";
q3AnswerCDrop = "span.draggable-drop:nth-child(3)";

//Question 4
q4TextField1 = "input.form:nth-child(1)";
q4TextField2 = "input.form:nth-child(2)";

//Question 5
q5GetUpBlock = "#parsons-1-block-0";
q5EatBreakfastBlock = "#parsons-1-block-1";
q5BrushYourTeethBlock = "#parsons-1-block-0";
q5AnswerRegion = "#parsons-1-answer";

//Question 6
q6CodeBlock = "div.ac_code_div:nth-child(3) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)";
q6UISlider = "#timedactive > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1)";
q6runButton = "#timedactive > div:nth-child(1) > div:nth-child(2) > button:nth-child(1)";

//Question7
q7CodeBlock = "div.ac_code_div:nth-child(3) > div:nth-child(1)";
q7ShowCodeLens = "button.ac_opt:nth-child(4)";
q7HideCodeLens = "button.ac_opt:nth-child(4)";
q7uiSlider = "#timedactex > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1)";
q7runButton = "#timedactex > div:nth-child(1) > div:nth-child(2) > button:nth-child(1)";

}