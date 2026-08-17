import { Page, Locator, expect} from "@playwright/test";
import testdata from '../testdata/website.json';

export class Ilovepdf {
  readonly page: Page;
  readonly pdfToWord: Locator;
  readonly selectPdfFile: Locator;
  readonly convertToWord: Locator;
  readonly downloadWord: Locator;

  
  
  constructor(page: Page) {
    this.page = page;
    this.pdfToWord = page.locator('//a[@title="PDF to Word"]');
    this.selectPdfFile = page.locator('//input[@type="file"][1]');
    this.convertToWord = page.locator('//button[@id="processTask"]');
    this.downloadWord = page.locator('//a[@id="pickfiles"]');
    
  }
 readonly buttonSelection = (button : string) => this.page.locator(`//a[@title="${button}"][1]`)
 readonly searchSuggestionSelection = (text: string) => this.page.locator(`(//a[contains(@title,"${text}")][1])[1]`)

 async goToIlovepdfWebsite() {
       await this.page.goto(testdata.ilovepdfUrl);
       await this.pdfToWord.waitFor();
    }

}
