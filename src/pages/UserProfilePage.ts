import { Page, expect } from '@playwright/test';
// import {generateUniqueUsername} from '../utils/testRandom';
import { BasePage } from './BasePage';

export class UserProfilePage extends BasePage{
  page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }


// Page element selectors
private deleteAccountCheckbox = "#delacct";
private deleteAccountButton = "input[value='Delete']"; 



// Action Methods
async clickDeleteAccountCheckbox() {
  await this.page.click(this.deleteAccountCheckbox);
}

async clickDeleteAccountButton() {
  await this.page.click(this.deleteAccountButton);
}

//A JavaScript confirmation dialog box appears - the BasePage has a method clickOKOnDialog()
}