import { Page, Locator, expect} from "@playwright/test";
import testdata from '../testdata/website.json';

export class FlipkartHeaders {
  readonly page: Page;
  readonly loginButton: Locator;
  readonly mobileNumberInput: Locator;
  readonly requestOtpButton: Locator;
  readonly cartButton: Locator;
  readonly searchBar: Locator;
  readonly searchbarSuggestion: Locator;
  readonly instagramIcon: Locator;
  readonly rightwidgetArrow: Locator;
  readonly fashionIcon: Locator;
  readonly headerList: Locator[];
  
  //List format
  //declaring all the classes in and inside the same

  constructor(page: Page) {
    this.page = page;
    this.loginButton = page.locator('(//a[@title="Login"])[1]');
    this.mobileNumberInput = page.locator(
      'input[type="tel"], input[type="text"]:not([title*="Search"])'
    ).first();
    this.requestOtpButton = page.getByRole('button', { name: /request otp/i });
    this.cartButton = page.locator('//a[@title="Cart"][1]');
    this.searchBar = page.locator('//input[@title="Search for Products, Brands and More" and not(@readonly)]');
    this.searchbarSuggestion = page.locator('//a[contains(@title,"iPhone 17")][1]');
    this.instagramIcon = page.locator('a[href*="instagram.com"]');
    this.rightwidgetArrow = page.locator('//button[@aria-label="Next Slide"]');
    this.fashionIcon = page.locator('//div[@aria-label="Fashion"]')
    this.headerList = [
      this.loginButton,
      this.cartButton,
      this.searchBar,
    ];
    //inside a method expect should not be there/ declared
    
  }
 readonly buttonSelection = (button : string) => this.page.locator(`//a[@title="${button}"][1]`)
 readonly searchSuggestionSelection = (text: string) => {
    const escapedText = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return this.page
      .locator('a[href*="/search?q="]')
      .filter({ hasText: new RegExp(escapedText, 'i') })
      .first();
 }

 async goToFlipkartWebsite() {
       await this.page.goto(testdata.flipkartUrl);
       await this.loginButton.waitFor();
    }
  async searchingText(text : string = 'iPhone'){
        await this.searchBar.click();
        await this.searchBar.clear();
        await this.searchBar.fill(text);
  }

  async requestLoginOtp(mobileNumber: string) {
        await this.page.waitForLoadState('domcontentloaded');

        const isLoginFormVisible = async () => {
          try {
            await this.requestOtpButton.waitFor({ state: 'visible', timeout: 5000 });
            return true;
          } catch {
            return false;
          }
        };

        if (!(await isLoginFormVisible())) {
          try {
            await this.loginButton.click({ timeout: 10000 });
          } catch (error) {
            if (!(await isLoginFormVisible())) {
              throw error;
            }
          }
        }

        await this.mobileNumberInput.waitFor({ state: 'visible', timeout: 30000 });
        await this.mobileNumberInput.fill(mobileNumber);
        await this.requestOtpButton.waitFor({ state: 'visible', timeout: 30000 });
        await this.requestOtpButton.click();
  }

}
