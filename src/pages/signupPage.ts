import { Page, expect } from '@playwright/test';
import {generateUniqueUsername} from '../utils/testRandom';
import { User } from '../data/user';

export class SignUpPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Page element locators/Selectors  - deleted private in front
  // Look to be copied from login -- probably can delete here
  /*usernameInput = "//input[@id='auth_user_username']";
  passwordInput = "//input[@id='auth_user_password']";
  loginButton = "//button[@id='login_button']";
  errorMessage = "//div[normalize-space(text())='Invalid login']";
  profileDropDown = "(//a[@id='navbarDropdown'])[1]";
  logoutLink = "//a[normalize-space(text())='Log Out']";*/

  // Page selectors
  registrationHeading = '//h2[text()="Runestone Registration"]';

  // Additional element locators/Selectors - Registration Page - necessary for teacher tests on Logout
  //signUpButton = "a.btn-primary:nth-child(3)";
  userNameBox = "#auth_user_username";
  firstNameBox = "#auth_user_first_name";
  lastNameBox = "#auth_user_last_name";
  emailBox = "#auth_user_email";
  passwordBox = "#auth_user_password";
  confirmPassword = "#auth_user_password_two";
  courseNameBox = "#auth_user_course_id";
  iAgreeCheckbox = "#auth_user_accept_tcp";
  createCourseCheckbox = "#ccn_checkbox";
  signUpButton = 'text="Sign Up"';
  //signUpBox = ".btn";
  // Spare some change? Page
  sorryImBrokeAsHell = "a.btn";
  
  // Build a Custom Course page
  /* These selectors are outside the scope of this page.
  institutionBox = "//*[@id='institution']";    // required - School of Hard Knocks
  stateDropDown = "//*[@id='state']";   //required  - New Jersey
  // may need help with selecting a state
  courseLevel = "//*[@id='courselevel']";   //required - Graduate
  miscBook = "/html/body/div[2]/div[2]/form/div[2]/div[2]/label/input";
  courseName = "//*[@id='projectname']";   
  makeMeInstructorBox = "/html/body/div[2]/div[2]/form/div[4]/div[3]/label/input"; //autoselected wont need
  termStartDate = "//*[@id='startdate']";
  submitButton = "/html/body/div[2]/div[2]/form/input";
// Congratulation Page
congratsUserIcon = "/html/body/div[1]/div/div[2]/ul[1]/li[4]/a/i";
congratsLogOut = "/html/body/div[1]/div[2]/div[2]/ul[1]/li[4]/ul/li[17]/a";*/
  

  // Action Methods
  /*async navigateToLogin() {
    await this.page.goto('/user/login');
  }*/
    async navigateToSignupPage() {
      await this.page.goto('/runestone/default/user/register');
      await expect(this.page.locator(this.registrationHeading)).toBeVisible();
      await expect(this.page.locator(this.userNameBox)).toBeVisible();
      await expect(this.page.locator(this.firstNameBox)).toBeVisible();
      await expect(this.page.locator(this.lastNameBox)).toBeVisible();
      await expect(this.page.locator(this.emailBox)).toBeVisible();
      await expect(this.page.locator(this.passwordBox)).toBeVisible();
      await expect(this.page.locator(this.confirmPassword)).toBeVisible();
      await expect(this.page.locator(this.courseNameBox)).toBeVisible();
      await expect(this.page.locator(this.iAgreeCheckbox)).toBeVisible();
      await expect(this.page.locator(this.createCourseCheckbox)).toBeVisible();
      await expect(this.page.locator(this.signUpButton)).toBeVisible();
    }

  /*async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }
// new code for signoutTest, below delete if fubar
  async login2(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }*/
 
//ATTEMPT AT TEACHER LOGIN NIGHTMARE
  /*async login3(username: string, password: string) {
    await this.page.click(this.signUpButton);
    await this.page.fill(this.userNameBox, 'The Teacher');
    await this.page.fill(this.firstNameBox, 'Han');
    await this.page.fill(this.lastNameBox, 'Solo');
    await this.page.fill(this.emailBox, 'Hansolo@gmail.com');
    await this.page.fill(this.passwordBox, 'Han');
    await this.page.fill(this.confirmPassword, 'Han');
    await this.page.fill(this.courseName, 'Overview');
    await this.page.click(this.iAgreeCheckbox);
    await this.page.click(this.createCourseCheckbox);
    await this.page.click(this.sorryImBrokeAsHell);
    await this.page.fill(this.institutionBox, 'Corellia');
    await this.page.fill(this.stateDropDown, 'New Jersey');

    const randomNumber = Math.floor(Math.random() * (1000000000)).toString();
    const uniqueName = `loremipsum${randomNumber}`;
    const uniqueEmail = `loremipsum${randomNumber}@tripleten.com`;
*/

    /*   - JUST FOR COMPARISON 
    await page.locator('a.btn-primary:nth-child(3)').first().click();
    //And - I put valid information into the "Username" text entry field
    await page.locator('#auth_user_username').fill('Student5');
    //And - put valid information into the "First Name" text entry field
    await page.locator('#auth_user_first_name').fill('Student5');
    //And - I put valid information into the "Last Name" text entry field
    await page.locator('#auth_user_last_name').fill('Student5');
    //And - I put valid information into the "Email" text entry field
    await page.locator('#auth_user_email').fill('Student5@gmail.com');
    //And - I put valid information into the "Password" text entry field
    await page.locator('#auth_user_password').fill('Student5');
    //And - I put valid information into the "Confirm Password" text entry field
    await page.locator('#auth_user_password_two').fill('Student5');
    //And - I put valid information into the "Course Name" text entry field
    await page.locator('#auth_user_course_id').fill('overview');
    //And - I click the "I agree" policy checkbox
    await page.locator('#auth_user_accept_tcp').click();
    //And - I click the "Sign Up" button
    await page.locator('.btn').click();
    //Then - I should be taken to the "Support Runestone Academy" donations page
    await expect(page).toHaveURL('/donate'); 
    */


   // await this.page.fill(this.usernameInput, username);
  //  await this.page.fill(this.passwordInput, password);
    //await this.page.click(this.loginButton);




  //}



  /*async getErrorMessage() {
    return await this.page.textContent(this.errorMessage);
  }

  async logout(){
    await this.page.click(this.profileDropDown);
    await this.page.click(this.logoutLink);
  } */

  async signUpRandomUserForOverview(){
    
    var userName = generateUniqueUsername('Howard');
    var userEmail = `${userName}@mailinator.com`;
    console.log(`Signing up Random User ${userName} / ${userEmail}`);
    await this.navigateToSignupPage();
    await this.page.locator(this.userNameBox).fill(userName);
    await this.page.locator(this.firstNameBox).fill(userName);
    await this.page.locator(this.lastNameBox).fill('Testworthy');
    await this.page.locator(this.emailBox).fill(userEmail);
    await this.page.locator(this.passwordBox).fill('password123');
    await this.page.locator(this.confirmPassword).fill('password123');
    await this.page.locator(this.courseNameBox).fill('overview');
    await this.page.locator(this.iAgreeCheckbox).click();
    await this.page.locator(this.signUpButton).click();
    await expect(this.page.locator('h1')).toContainText('Support Runestone Academy');

  }

  async completeSignUpForm(user: User){
    // Completes the signup form with information from the passed user object and clicks Sign Up
    // Does NOT poll to see result, as this will be handled by the test (testing for success or error message)

    await this.page.locator(this.userNameBox).fill(user.username);
    await this.page.locator(this.firstNameBox).fill(user.firstName);
    await this.page.locator(this.lastNameBox).fill(user.lastName);
    await this.page.locator(this.emailBox).fill(user.email);
    await this.page.locator(this.passwordBox).fill(user.password);
    await this.page.locator(this.confirmPassword).fill(user.confirmPassword);
    await this.page.locator(this.courseNameBox).fill(user.initialCourseName);
    if (user.iAgreeTOC == true){
      
      await this.page.locator(this.iAgreeCheckbox).click();
    }
    if (user.createCourseOnSignup == true){
      await this.page.locator(this.createCourseCheckbox).click();
    }
    await this.page.locator(this.signUpButton).click();
    


  }

  async verifySuccessfulSignUp(username: string) {

  }

}
