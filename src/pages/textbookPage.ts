import { Page } from '@playwright/test';
import { BasePage } from './BasePage';


export class TextbookPage extends BasePage {
  page: Page;

  constructor(page: Page) {
    super(page)
    this.page = page;
  }

   // Page element locators/Selectors (Table of Contents section)
  private chapterOneTitle = "a[href='ActiveCode/toctree.html']";
  private thisChapterDropdown = "li[class='dropdown globaltoc-container']";
  private chapter1_1Title = "a[href='python.html']";
  private annotationSidebarButton = "button[aria-label='Annotation sidebar']";


   // Page element locators/Selectors (Navbar section)
  private userMenuIcon = ".glyphicon-user";
  private userMenu = ".user-menu";
  private scratchACIcon = ".glyphicon-pencil";
  private scratchACModal = ".scratch-ac-modal";
  private helpMenuIcon = ".glyphicon-question-sign";
  private helpMenu = "//*[@id='scratch_ac_link']/following-sibling::li[2]"
  


    


  // Action Methods (TOC section)
  async clickChapterOne() {
    await this.page.click(this.chapterOneTitle);
  }
  async clickThisChapter() {
    await this.page.click(this.thisChapterDropdown);
  }
  async clickChapter1_1() {
    await this.page.click(this.chapter1_1Title);
  }
  async clickAnnotationSidebarButton() {
    await this.page.click(this.annotationSidebarButton);
  }
  

  // Action Methods (navbar section)
  async clickUserMenuIcon() {
    await this.page.click(this.userMenuIcon);
  }
  async clickScratchACIcon() {
    await this.page.click(this.scratchACIcon);
  }
  async clickHelpMenuIcon() {
    await this.page.click(this.helpMenuIcon);
  }
  async getUserText() {
    return await this.page.textContent(this.userMenu);
  }
  async getScratchACText() {
    return await this.page.textContent(this.scratchACModal);
  }
  async getHelpMenuText() {
    return await this.page.textContent(this.helpMenu);
  }
  
}