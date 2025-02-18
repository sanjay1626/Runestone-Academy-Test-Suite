import { Page, expect } from '@playwright/test';
import { TextbookPage } from '../textbookPage';

export class OverviewTextbookParsonsProblemsPage extends TextbookPage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  // Section Selectors //
Section2_3 = "//section[@id='parsons-problems-mixed-up-blocks']"
Section2_3_1 = "//section[@id='graph-based-grading']"
  // Error and Success messages //
parsonsSuccessMessage = "//div[@class='alert alert-info']"
parsonsAddMoreBlocksMessage = "//*[text()='Your answer is too short. Add more blocks.']"
parsonsErrorMessage = "//*[text()='Highlighted blocks in your answer are wrong or are in the wrong order. This can be fixed by moving, removing, or replacing highlighted blocks.']"
  // Morning Parsons Selectors //
parsons1Modal = "//div[@id='morning']"
parsons1SourceSection = "//div[@id='parsons-1-sourceRegion']"
parsons1AnswerSection = "//div[@id='parsons-1-answerRegion']"
parson1Block0 = "//div[@id='parsons-1-block-0']"
parsons1Block1 = "//div[@id='parsons-1-block-1']"
parsons1Block2 = "//div[@id='parsons-1-block-2']"
parsons1CheckButton = "//button[@id='parsons-1-check']"
parsons1ResetButton = "//button[@id='parsons-1-reset']"
morningSourceShowButton = "//button[@id='morning_src_show']"
sourceModalBox = "//div[@id='morning_src']"
morningSourceHide = "//button[@id='morning_src_hide']"
morningPretextShowButton = "//button[@id='ptx_morning_src_show']"
morningPretextSourceBox = "//div[@id='ptx_morning_src']"
morningPretextHideButton = "//button[@id='ptx_morning_src_hide']"
// Per_Person_Cost Parsons Selectors //
parsons2Modal = "//div[@id='per_person-cost']"
parsons2SourceSection = "//div[@id='parsons-2-sourceRegion']"
parsons2AnswerSection = "//div[@id='parsons-2-answerRegion']"
parsons2Block0 = "//div[@id='parsons-2-block-0']"
parsons2Block1 = "//div[@id='parsons-2-block-1']"
parsons2Block2 = "//div[@id='parsons-2-block-2']"
parsons2Block3 = "//div[@id='parsons-2-block-3']"
parsons2Block4 = "//div[@id='parsons-2-block-4']"
parsons2CheckButton = "//button[@id='parsons-2-check']"
parsons2ResetButton = "//button[@id='parsons-2-reset']"
perPersonCostSourceShowButton = "//button[@id='per_person_cost_src_show']"
perPersonCostSourceBox = "//div[@id='per_person_cost_src']"
perPersonCostSourceHideButton = "//button[@id='per_person_cost_src_hide']"
// Java_Countdown Parsons Selectors //
parsons3Modal = "//div[@id='java_countdown']"
parsons3SourceSection = "//div[@id='parsons-3-sourceRegion']"
parsons3AnswerSection = "//div[@id='parsons-3-answerRegion']"
parsons3Block0 = "//div[@id='parsons-3-block-0']"
parsons3Block1 = "//div[@id='parsons-3-block-1']"
parsons3Block2 = "//div[@id='parsons-3-block-2']"
parsons3Block3_distractor = "//div[@id='parsons-3-block-3']"
parsons3Block4 = "//div[@id='parsons-3-block-4']"
parsons3Block5 = "//div[@id='parsons-3-block-5']"
parsons3Block6 = "//div[@id='parsons-3-block-6']"
parsons3CheckButton = "//button[@id='parsons-3-check']"
parsons3ResetButton = "//button[@id='parsons-3-reset']"
parsons3HelpMeButton = "//button[@id='parsons-3-help']"
javaCountdownSourceShowButton = "//button[@id='java_countdown_src_show']"
javaCountdownSourceBox = "//div[@id='java_countdown_src']"
javaCountdownSourceHideButton = "//button[@id='java_countdown_src_hide']"
// Java_Countdown_Paired Parsons Selectors //
parsons4modal = "//div[@id='java_countdown_paired']"
parsons4SourceSection = "//div[@id='parsons-4-sourceRegion']"
parsons4AnswerSection = "//div[@id='parsons-4-answerRegion']"
parsons4Block0 = "//div[@id='parsons-4-block-0']"
parsons4Block1 = "//div[@id='parsons-4-block-1']"
parsons4Block2 = "//div[@id='parsons-4-block-2']"
parsons4Block3_distractor = "//div[@id='parsons-4-block-3']"
parsons4Block4 = "//div[@id='parsons-4-block-4']"
parsons4Block5 = "//div[@id='parsons-4-block-5']"
parsons4Block6 = "//div[@id='parsons-4-block-6']"
parsons4CheckButton = "//button[@id='parsons-4-check']"
parsons4ResetButton = "//button[@id='parsons-4-reset']"
javaCountdownPairedSourceShowButton = "//button[@id='java_countdown_paired_src_show']"
javaCountdownPairedSourceBox = "//div[@id='java_countdown_paired_src']"
javaCountdownPairedSourceHideButton = "//button[@id='java_countdown__paired_src_hide']"
// Java_Countdown_Paired2 Parsons Selectors //
parsons5modal = "//div[@id='java_countdown_paired2']"
parsons5SourceSection = "//div[@id='parsons-5-sourceRegion']"
parsons5AnswerSection = "//div[@id='parsons-5-answerRegion']"
parsons5Block0 = "//div[@id='parsons-5-block-0']"
parsons5Block1 = "//div[@id='parsons-5-block-1']"
parsons5Block2 = "//div[@id='parsons-5-block-2']"
parsons5Block3_distractor = "//div[@id='parsons-5-block-3']"
parsons5Block4 = "//div[@id='parsons-5-block-4']"
parsons5Block5 = "//div[@id='parsons-5-block-5']"
parsons5Block6 = "//div[@id='parsons-5-block-6']"
parsons5CheckButton = "//button[@id='parsons-5-check']"
parsons5ResetButton = "//button[@id='parsons-5-reset']"
javaCountdownPaired2SourceShowButton = "//button[@id='java_countdown_paired2_src_show']"
javaCountdownPaired2SourceBox = "//div[@id='java_countdown_paired2_src']"
javaCountdownPaired2SourceHideButton = "//button[@id='java_countdown__paired_src2_hide']"
// Simple_Dag Parsons Selectors //
parsons6modal = "//div[@id='simple_dag']"
parsons6SourceSection = "//div[@id='parsons-6-sourceRegion']"
parsons6AnswerSection = "//div[@id='parsons-6-answerRegion']"
parsons6Block0 = "//div[@id='parsons-6-block-0']"
parsons6Block1 = "//div[@id='parsons-6-block-1']"
parsons6Block2 = "//div[@id='parsons-6-block-2']"
parsons6Block3 = "//div[@id='parsons-6-block-3']"
parsons6CheckButton = "//button[@id='parsons-6-check']"
parsons6ResetButton = "//button[@id='parsons-6-reset']"
simpleDagSourceShowButton = "//button[@id='proof_blocks_src_show']"
simpleDagSourceBox = "//div[@id='proof_blocks_src']"
simpleDagSourceHideButton = "//button[@id='proof_blocks_src_hide']"
// Functions // 

}