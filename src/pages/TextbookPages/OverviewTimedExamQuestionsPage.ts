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
page2Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[2]/a";
page3Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[3]/a";
page4Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[4]/a";
page5Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[5]/a";
page6Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[6]/a";
page7Button = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[2]/ul/li[7]/a";

nextButton = "//input[@id='next']";
prevButton = "/html/body/div[3]/section/div[1]/div/div[3]/div[1]/ul[1]/li[1]/button"
timerDisplay = "//output[@id='timed1-output]";
startButton = "//input[@id='start']";
pauseButton = "//input[@id='pause']";
resumeButton = "//input[@id='pause']";
showSourceButton = "//input[@id='timed1_src_show']";
sourceAnswerBlock = "/html/body/div[3]/section/div[2]/div/div/div/pre"
hideSourceButton = "//input[@id='timed1_src_hide']";
flagQuestionButton = "//input[@id='flag']";
unflagQuestionButton = "//input[@id='flag']";
resetButton = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[3]/button[2]"
markAsCompletedButton = "//input[@id='completionButton']";
previousSectionButton = "//a[@href='shortanswer.html']";
nextSectionButton = "//a[@href='../Visualizers/toctree.html']";

//Question 1
q1OptionA = "//input[@id='questiontimed1_1_opt_0']";
q1OptionB = "//input[@id='questiontimed1_1_opt_1']";
q1OptionC = "//input[@id='questiontimed1_1_opt_2']";
q1OptionD = "//input[@id='questiontimed1_1_opt_3']";
q1OptionE = "//input[@id='questiontimed1_1_opt_4']"
q1Feedback = "//div[@id='question1_1_feedback']";

//Question 2
correctCell1 = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[2]/table/thead/tr/th[1]";
correctCell2 = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[2]/table/thead/tr/th[4]";
correctCell3 = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[2]/table/tbody/tr[1]/td[3]";
correctCell4 = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[2]/table/tbody/tr[1]/td[4]";

//Question 3
q3DragToAnswerABlock = "//input[@id='dnd2dnd2_drag1']";
q3DragToAnswerBBlock = "//input[@id='dnd2dnd2_drag2']";
q3DragToAnswerCBlock = "//input[@id='dnd2dnd2_drag3']";
q3AnswerADrop = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[2]/div[2]/span[1]";
q3AnswerBDrop = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[2]/div[2]/span[2]";
q3AnswerCDrop = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[2]/div[2]/span[3]";

//Question 4
q4TextField1 = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[1]/p/input[1]";
q4TextField2 = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[1]/p/input[2]";

//Question 5
q5GetUpBlock = "//input[@id='parsons-1-block-0']";
q5EatBreakfastBlock = "//input[@id='parsons-1-block-1']";
q5BrushYourTeethBlock = "//input[@id='parsons-1-block-2']";
q5AnswerRegion = "//input[@id='parsons-1-answerRegion']";

//Question 6
q6CodeBlock = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div[1]/div[3]/div";
q6UISlider = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div/div[2]/div/div/a";
q6runButton = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div/div[2]/button"

//Question7
q7CodeBlock = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div/div[3]/div";
q7ShowCodeLens = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div/div[2]/button[3]";
q7uiSlider = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div/div[2]/div/div/a";
q7runButton = "/html/body/div[3]/section/div[1]/div/div[3]/div[3]/div/div/div[2]/button[1]";

}