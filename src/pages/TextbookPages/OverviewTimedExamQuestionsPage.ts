import { Page, expect } from '@playwright/test';
import { TextbookPage } from '../textbookPage';

export class OverviewTimedExamQuestionsPage extends TextbookPage{
  page: Page; 

  headingText: string;
  chapterOverview: string;
  sectionNumber: string;

  page1Button: string;
  page2Button: string;
  page3Button: string;
  page4Button: string;
  page5Button: string;
  page6Button: string;
  page7Button: string;

  nextButton: string;
  prevButton: string;
  timerDisplay: string;
  startButton: string;
  pauseButton: string;
  resumeButton: string;
  examWarningBlock: string;
  showSourceButton: string;
  sourceAnswerBlock: string;
  hideSourceButton: string;
  flagQuestionButton: string;
  unflagQuestionButton: string;
  finishExamButton: string;
  markAsCompletedButton: string;
  completionCheckMark: string;
  previousSectionButton: string;
  nextSectionButton: string;

  q1OptionA: string;
  q1OptionB: string;
  q1OptionC: string;
  q1OptionD: string;
  q1OptionE: string;
  q1Feedback: string;

    //Question 2
  correctCell1: string;
  correctCell2: string;
  correctCell3: string;
  correctCell4: string;

    //Question 3
  q3AnswerStartPosition: string;
  q3AnswerZone: string;
  q3DragToAnswerABlock: string;
  q3DragToAnswerBBlock: string;
  q3DragToAnswerCBlock: string;
  q3AnswerADrop: string;
  q3AnswerBDrop: string;
  q3AnswerCDrop: string;
   q3ResetButton: string;

    //Question 4
  q4TextField1: string;
  q4TextField2: string;

    //Question 5
  q5GetUpBlock: string;
  q5EatBreakfastBlock: string;
  q5BrushYourTeethBlock: string;
  q5AnswerRegion: string;

    //Question 6
  q6CodeBlock: string;
  q6CodeBlockLine3: string;
  q6UISlider: string;
  q6runButton: string;
  q6TimeStamp: string;
  q6CodeCoach: string;
  q6ErrorTextBlock: string;

    //Question7
  q7CodeBlock: string;
  q7CodeBlockLine2: string;
  q7ShowCodeLens: string;
  q7HideCodeLens: string;
  q7uiSlider: string;
  q7runButton: string;
  q7TimeStamp: string;

        goToTimedExamQuestionsPage: any;
        getInitialTime: any;
        clickStartButton: any;
        getNewTime: any;
        isExamWarningVisible: any;
  


  constructor(page: Page) {
    super(page);
    this.page = page;

    //Locator Strings: Page heading and common content
  this.headingText = 'section#timed-exam-questions > h1';
  this.chapterOverview = 'section#timed-exam-questions p'
  this.sectionNumber = '//span[@class="section-number"]';

    this.page1Button = "#pageNums > ul:nth-child(1) > li:nth-child(1)";
    this.page2Button = "#pageNums > ul:nth-child(1) > li:nth-child(2)";
    this.page3Button = "#pageNums > ul:nth-child(1) > li:nth-child(3)";
    this.page4Button = "#pageNums > ul:nth-child(1) > li:nth-child(4)";
    this.page5Button = "#pageNums > ul:nth-child(1) > li:nth-child(5)";
    this.page6Button = "#pageNums > ul:nth-child(1) > li:nth-child(6)";
    this.page7Button = "#pageNums > ul:nth-child(1) > li:nth-child(7)";

    this.nextButton = "#next";
    this.prevButton = "#timed_Test > div:nth-child(1) > ul:nth-child(1) > li:nth-child(1) > button:nth-child(1)";
    this.timerDisplay = "#timed1-output";
    this.startButton = "#start";
    this.pauseButton = "#pause";
    this.resumeButton = "#pause";
    this.examWarningBlock = ".examwarning";
    this.showSourceButton = "#timed1_src_show";
    this.sourceAnswerBlock = ".highlight > pre:nth-child(1)";
    this.hideSourceButton = "#timed1_src_hide";
    this.flagQuestionButton = "#flag";
    this.unflagQuestionButton = "#flag";
    this.finishExamButton = "#finish";
    this.markAsCompletedButton = "#completionButton";
    this.completionCheckMark = ".glyphicon-ok";
    this.previousSectionButton = "#relations-prev > a:nth-child(1)";
    this.nextSectionButton = "#relations-next > a:nth-child(1)";

    
    //Question 1
    this.q1OptionA = "#questiontimed1_1_opt_0";
    this.q1OptionB = "#questiontimed1_1_opt_1";
    this.q1OptionC = "#questiontimed1_1_opt_2";
    this.q1OptionD = "#questiontimed1_1_opt_3";
    this.q1OptionE = "#questiontimed1_1_opt_4";
    this.q1Feedback = "#question1_1_feedback";

    //Question 2
    this.correctCell1 = "th.head:nth-child(1)";
    this.correctCell2 = "th.head:nth-child(4)";
    this.correctCell3 = "td.clickable:nth-child(3)";
    this.correctCell4 = "td.clickable:nth-child(4)";

    //Question 3
    this.q3AnswerStartPosition = "div.rsdraggable:nth-child(1)";
    this.q3AnswerZone = "div.rsdraggable:nth-child(1)";
    this.q3DragToAnswerABlock = "#dnd2dnd2_drag1";
    this.q3DragToAnswerBBlock = "#dnd2dnd2_drag2";
    this.q3DragToAnswerCBlock = "#dnd2dnd2_drag3";
    this.q3AnswerADrop = "span.draggable-drop:nth-child(1)";
    this.q3AnswerBDrop = "span.draggable-drop:nth-child(2)";
    this.q3AnswerCDrop = "span.draggable-drop:nth-child(3)";
    this.q3ResetButton = "button.drag-button:nth-child(2)";

    //Question 4
    this.q4TextField1 = "input.form:nth-child(1)";
    this.q4TextField2 = "input.form:nth-child(2)";

    //Question 5
    this.q5GetUpBlock = "#parsons-1-block-0";
    this.q5EatBreakfastBlock = "#parsons-1-block-1";
    this.q5BrushYourTeethBlock = "#parsons-1-block-0";
    this.q5AnswerRegion = "#parsons-1-answer";

    //Question 6
    this.q6CodeBlock = "div.ac_code_div:nth-child(3) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)";
    this.q6CodeBlockLine3 = "div.ac_code_div:nth-child(3) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(3) > pre:nth-child(2)";
    this.q6UISlider = "#timedactive > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1)";
    this.q6runButton = "#timedactive > div:nth-child(1) > div:nth-child(2) > button:nth-child(1)";
    this.q6TimeStamp = "#timedactive > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > span:nth-child(2)";
    this.q6CodeCoach = "div.alert:nth-child(4)";
    this.q6ErrorTextBlock = "#timedactive_errinfo";

    //Question7
    this.q7CodeBlock = "div.ac_code_div:nth-child(3) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1)";
    this.q7CodeBlockLine2 = "div.ac_code_div:nth-child(3) > div:nth-child(1) > div:nth-child(6) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(2) > pre:nth-child(2)";
    this.q7ShowCodeLens = "button.ac_opt:nth-child(4)";
    this.q7HideCodeLens = "button.ac_opt:nth-child(4)";
    this.q7uiSlider = "#timedactex > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > a:nth-child(1)";
    this.q7runButton = "#timedactex > div:nth-child(1) > div:nth-child(2) > button:nth-child(1)";
    this.q7TimeStamp = "#timedactex > div:nth-child(1) > div:nth-child(2) > div:nth-child(2) > span:nth-child(2)";
}
  }

  async goToTimedExamQuestionsPage() {
    await this.page.goto('/ns/books/published/overview/Assessments/timed.html');
    await expect(this.page.locator(this.headingText)).toContainText('Timed Exam Questions');
    await expect(this.page.locator(this.sectionNumber)).toContainText('2.7')
  }

  async getInitialTime() {
    const timerElement = this.page.locator(this.timerDisplay);
    return await timerElement.textContent();
}

  async clickStartButton() {
  await this.page.click(this.startButton);
}

  async getNewTime() {
    const timerElement = this.page.locator(this.timerDisplay);
    return await timerElement.textContent();
}

  async isExamWarningVisible() {
    return await this.page.locator(this.examWarningBlock).isVisible();
}

  async clickPauseButton() {
  await this.page.locator(this.pauseButton).click();
}

  async clickResumeButton() {
  await this.page.locator(this.resumeButton).click();
}

  async clickShowSourceButton() {
  await this.page.locator(this.showSourceButton).click();
}

  async isSourceAnswerBlockVisible() {
  return await this.page.locator(this.sourceAnswerBlock);
}
