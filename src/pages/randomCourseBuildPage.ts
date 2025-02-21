import { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { Course } from '../data/course';

export class CourseBuildPage {
  
  page: Page;

  // Locators for the course creation form
  private institution = '#institution';
  private state = '#state';
  private courseLevel = '#courselevel';
  private courseBookOverview = 'input[name="courseBook"][value="overview"]';
  private projectNameInput = '#randomCourse';
  private logInRequirementsCheckbox = '#loginreq';
  private makeMeInstructorCheckbox = '#instructor';
  private startDateInput = '#startdate';
  private submitButton = 'input.btn.btn-default';
  private courseTitleHeader = 'h1';

  // Constructor to initialize the page
  constructor(page: Page) {
    this.page = page;
  }
}