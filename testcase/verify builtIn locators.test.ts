import { test, expect, type Locator } from "@playwright/test";
// 1. page.getByAltText()
test("Verify Playwright getByAltText Locator", async ({ page }) => {
    await page.goto("https://demo.nopcommerce.com/");
    // It returns a web element, a locator
    // No actions are performed; only the element is located
    // page.getByAltText() is used to locate an element by its alt text
    // Usually used for images or elements that support alt attribute
    // const logo: Locator = page.locator('//img[@alt="Icon for demo.nopcommerce.com"]');
    const logo: Locator = page.getByAltText("Icon for demo.nopcommerce.com");
    await expect(logo).toBeVisible({ timeout: 30000 });
});


// 2. page.getByText()
// page.getByText()
// Find the element by the text it contains
// You can match by substring or exact string
// Locate by visible text
// Use this to find non-interactive elements like div, span, p etc
// For interactive elements like a, input etc use locator
test("Verify Playwright getByText Locator", async ({ page }) => {
    await page.goto("https://www.amazon.in/");
    const text: Locator = page.getByText("Appliances for your home | Up to 55% off");
    await expect(text).toBeVisible({ timeout: 80000 });
    // For text attribute alone --> //*[text()=""]
    // Alternate way:
    // await expect(page.getByText("Welcome to our store")).toBeVisible();
});



// 3. page.getByRole()
// to locate by explicit and implicit accessibility attributes.
// Role Locators includes interactive elements like buttons, checkboxes, headings, links, tables and many more and follow W3C Specifications for ARIA Role
test('navigate to amazon and click sign in', async ({ page }) => {
  test.setTimeout(60000); // 60s — must be larger than your 40s wait + page load
  await page.goto('https://www.amazon.in/');
  //Click the "Sign in" link using getByRole
  //The accessible name comes from the link text "Hello, sign in Account & Lists"
  await page.getByRole('link', { name: /sign in/i }).first().click();
  //Wait for the next page (sign-in page) to load
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/signin|ap\/signin/i);
  //Stay on the loaded page for 40 seconds
  await page.waitForTimeout(40000);
});



// 4. page.getByLabel()
//to locate a form control by associated label's text.
test("Verify Playwright getByLabel Locator", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.getByRole("link", { name: "Register" }).click();
    await expect(page.getByRole("heading",{name:"Register"})).toBeVisible();
    await page.getByLabel("First name:").fill("John");
    await page.getByLabel("Last name:").fill("Doe");
    await page.getByLabel("Email:").fill("john.doe@example.com");
    await page.waitForTimeout(5000);
})
test("verify Playwright getByLabel2 Locatpr", async({page})=>{
    await page.goto("https://www.uipath.com/resources/automation-analyst-reports/forrester-wave-autonomous-testing-platforms?utm_source=bing&utm_medium=paid_search&utm_team=pdi&utm_team_geo=global&utm_campaign=US_Tier-1_ENG_Mix_T8_Agentic-Testing&utm_term=automation%20testing-b-c-o&utm_content=&&msclkid=0d576af56ee6134d85b600c615823230&gclid=0d576af56ee6134d85b600c615823230&gclsrc=3p.ds&gad_source=7&gad_campaignid=23829973438");
    await page.waitForTimeout(5000);
    await page.getByLabel("Business Email").fill("john.doe@example.com");
    await page.waitForTimeout(10000);
})



// 5. page.getByPlaceholder()
test("Verify Playwright getByPlaceholder Locator", async({page})=>{
    await page.goto("https://www.uipath.com/resources/automation-analyst-reports/forrester-wave-autonomous-testing-platforms?utm_source=bing&utm_medium=paid_search&utm_team=pdi&utm_team_geo=global&utm_campaign=US_Tier-1_ENG_Mix_T8_Agentic-Testing&utm_term=automation%20testing-b-c-o&utm_content=&&msclkid=0d576af56ee6134d85b600c615823230&gclid=0d576af56ee6134d85b600c615823230&gclsrc=3p.ds&gad_source=7&gad_campaignid=23829973438");
    await page.waitForTimeout(5000);
    await page.getByPlaceholder("Business Email").fill("ameen@gmail.com");
    await page.waitForTimeout(10000);  
})



// 6. page.getByTitle()
test("Verify Playwright getByTitle Locator", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");
  const link: Locator = page.getByTitle("Show details for $25 Virtual Gift Card");

  await expect(link).toBeVisible({ timeout: 30000 });
});



// 7. page.getByTestId()
// to locate an element based on its data-testid attribute
// When to use: hen text or role based locators are unstable  or not suitable

  