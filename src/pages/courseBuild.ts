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

  //admin menu buttons
  classAdministrationButton = ('#v-pills-profile-tab');
  newCourseButton = 'button.list-group-item[type="submit"]';

  // Constructor to initialize the page
  constructor(page: Page) {
    this.page = page;
  }


  // New function to set institution
  async setInstitution(institution: string) {
    await this.page.locator(this.institution).fill(institution);
  }

  // New function to set state
  async setState(state: string) {
    await this.page.locator(this.state).selectOption({ value: state });
  }

  // New function to set course level
  async setCourseLevel(level: string) {
    await this.page.locator(this.courseLevel).selectOption({ value: level });
  }

  // New function to set course type to "overview"
  async setCourseType() {
    await this.page.locator(this.courseBookOverview).click();
  }

  //Function to build a random course




  // New function to set a random course name 
  async setProjectName(projectName: string) {
    await this.page.locator(this.projectNameInput).fill(projectName);
  }


  // New function to set the start date
  async setStartDate(date: string) {
    await this.page.locator(this.startDateInput).click();
    await this.page.locator(`td.day[data-date="${date}"]`).waitFor({ state: 'visible' });
    await this.page.locator(`td.day[data-date="${date}"]`).click();
  }

  // New function to submit the form
  async submitForm() {
    await this.page.locator(this.submitButton).click();
  }

  // New function to verify the course title in the header
  async verifyCourseTitle(expectedTitle: string) {
    await expect(this.page.locator(this.courseTitleHeader)).toHaveText(expectedTitle);
  }
}
