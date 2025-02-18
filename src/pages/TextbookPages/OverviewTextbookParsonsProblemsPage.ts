import { Page, expect } from '@playwright/test';
import { TextbookPage } from '../textbookPage';

export class OverviewTextbookParsonsProblemsPage extends TextbookPage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

// Morning Parsons Selectors
parsons1Modal = "//div[@id='parsons-1]"
parsons1SourceSection = "//div[@id='parsons-1-source']"
parsons1AnswerSection = "//div[@id='parsons-1-answer']"
getUpBlock = "//div[@id='parsons-1-block-0']"
eatBreakfastBlock = "//div[@id='parsons-1-block-1']"
brushYourTeethBlock = "//div[@id='parsons-1-block-2']"
parsons1CheckButton = "//button[@id='parsons-1-check']"
parsons1ResetButton = "//button[@id='parsons-1-reset']"
parsons1CorrectCheck = "//div[@class='runestone parsons-container isCorrect']" // May not work
parsons1IncorrectCheck = "//div[@class='runestone parsons-container isInCorrect']" // May not work
parsons1SuccessMessage = "//div[@class=alert alert-info']"
parsons1AddMoreBlocksMessage = "//*[text()='Your answer is too short. Add more blocks.']"
morningSourceShowButton = "//button[@id='morning_src_show']"
sourceModalBox = "//div[@id='morning_src']"
morningSourceHide = "//button[@id='morning_src_hide']"
morningPretextShowButton = "//button[@id='ptx_morning_src_show']"
morningPretextSourceBox = "//div[@id='ptx_morning_src']"
morningPretextHideButton = "//button[@id='ptx_morning_src_hide']"
// Per_Person_Cost Parsons Selectors
parsons2Modal = "//div[@id='parsons-2']"
parsons2SourceSection = "//div[@id='parsons-2-source']"
parsons2AnswerSection = "//div[@id='parsons-2-answer']"
billTotalBlock = "//div[@id='parsons-2-block-0']"
tipBlock = "//div[@id='parsons-2-block-1']"
billAndTipBlock = "//div[@id='parsons-2-block-2']"
perPersonCostBlock = "//div[@id='parsons-2-block-3']"
printFunctionBlock = "//div[@id='parsons-2-block-4']"
parsons2CheckButton = "//button[@id='parsons-2-check']"
parsons2ResetButton = "//button[@id='parsons-2-reset']"
parsons2CorrectCheck = "//div[@class='runestone parsons-container isCorrect']" // May not work
parsons2IncorrectCheck = "//div[@class='runestone parsons-container isInCorrect']" // May not work
perPersonCostSourceShowButton = "//button[@id='per_person_cost_src_show']"
perPersonCostSourceBox = "//div[@id='per_person_cost_src']"
perPersonCostSourceHideButton = "//button[@id='per_person_cost_src_hide']"
// Java_Countdown Parsons Selectors
parsons3Modal = "//div[@id='parsons-3']"
parsons3SourceSection = "//div[@id='parsons-3-source']"
parsons3AnswerSection = "//div[@id='parsons-3-answer']"
publicClassBlock = "//div[@id='parsons-3-block-0']"
publicStaticVoidBlock = "//div[@id='parsons-3-block-1']"
forLoopBlock = "//div[@id='parsons-3-block-2']"
distractorForLoopBlock = "//div[@id='parsons-3-block-3']"
systemOutBlock = "//div[@id='parsons-3-block-4']"
firstBracketBlock = "//div[@id='parsons-3-block-5']"
finalBracketBlock = "//div[@id='parsons-3-block-6']"
parsons3CheckButton = "//button[@id='parsons-3-check']"
parsons3ResetButton = "//button[@id='parsons-3-reset']"
parsons3HelpMeButton = "//button[@id='parsons-3-help']"
parsons3CorrectCheck = "//div[@class='runestone parsons-container isCorrect']" // May not work
parsons3IncorrectCheck = "//div[@class='runestone parsons-container isInCorrect']" // May not work
javaCountdownSourceShowButton = "//button[@id='java_countdown_src_show']"
javaCountdownSourceBox = "//div[@id='java_countdown_src']"
javaCountdownSourceHideButton = "//button[@id='java_countdown_src_hide']"
// Java_Countdown_Paired Parsons Selectors

// Java_Countdown_Paired2 Parsons Selectors

// Simple_Dag Parsons Selectors
}