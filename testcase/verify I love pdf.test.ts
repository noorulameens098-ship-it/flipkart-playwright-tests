import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';
import { Ilovepdf } from '../page/filehandling'; //importing the class from the POM Class, and export keyword in class should be mandatory for exporting that particular class here in the testcase
import testdata from '../testdata/website.json';

test.describe.configure({ mode: 'serial' }); // ✅ force sequential execution

test.describe('Smoke Testcases - Hoops', () => {
  let browser: Browser;
  let context: BrowserContext;
  let page: Page;
  let filehandle: Ilovepdf; //Declaring the calss object, filehandle is the object of the Ilovepdf class.

  test.beforeAll(async () => {
    browser = await chromium.launch({ headless: !!process.env.CI, slowMo: 100 });// add slowMo for stability
    context = await browser.newContext();
    page = await context.newPage();
    filehandle = new Ilovepdf(page); //Object Creation

    await filehandle.goToIlovepdfWebsite();
    await page.waitForLoadState('domcontentloaded');
  });

  test.afterAll(async () => {
    await context.close();
    await browser.close();
  });

  // 🔹 TEST 1
  test('Basic testcase', async () => {
    await expect(filehandle.pdfToWord).toBeVisible();
    await filehandle.pdfToWord.click();
    await page.waitForLoadState('networkidle');
    await filehandle.selectPdfFile.setInputFiles('testdata/Tosca.pdf');
    await page.waitForTimeout(5000);
    await filehandle.convertToWord.click();
    await page.waitForTimeout(5000);
    //await filehandle.downloadWord.click();
    const [downloadedFile] = await Promise.all([page.waitForEvent('download'), filehandle.downloadWord.click() ]);
    console.log(downloadedFile);
    await page.waitForTimeout(5000);
  });
});
