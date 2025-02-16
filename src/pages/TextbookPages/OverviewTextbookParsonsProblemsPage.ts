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
eatBreakfastBlock = "//div[@id='parsons-1-block-1']"
brushYourTeethBlock = "//div[@id='parsons-1-block-2']"
getUpBlock = "//div[@id='parsons-1-block-0']"
parsons1CheckButton = "//button[@id='parsons-1-check']"
parsons1ResetButton = "//button[@id='parsons-1-reset']"
parsons1CorrectCheck = "//div[@class='runestone parsons-container isCorrect']"
parsons1IncorrectCheck = "//div[@class='runestone parsons-container isInCorrect']"
morningSourceShowButton = "//button[@id='morning_src_show']"
// Add a selector for the source dropdown/modal that appears after clicking the show source button
morningSourceHide = "//button[@id='morning_src_hide']"
morningPretextShowButton = "//button[@id='ptx_morning_src_show']"
// Add a selector for pretext dropdown/modal that appears after clicking the show pretext button
morningPretextHideButton = "//button[@id='ptx_morning_src_hide']"

// Per_Person_Cost Parsons Selectors

// Java_Countdown Parsons Selectors

// Java_Countdown_Paired Parsons Selectors

// Java_Countdown_Paired2 Parsons Selectors

// Simple_Dag Parsons Selectors
}