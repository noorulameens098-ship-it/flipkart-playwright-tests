import{test, expect, Locator} from "@playwright/test";

test("XPath demo in playwright", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");

    //Absolute XPath
    const absolutelogo: Locator = page.locator("xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
    await expect(absolutelogo).toBeVisible();

    //Relative XPath
    const relativelogo:Locator=page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(relativelogo).toBeVisible();

    
    const products=page.locator("//h2/a[contains(@href,'computer')]");
    // Creating a locator to identify all computer related products
    // This XPath finds anchor (<a>) elements inside <h2> tags where the href attribute contains the word "computer"
    // contains() is used because the href value may contain dynamic text but will include the keyword "computer"
    
    
    const productsCount: number= await products.count();
    // Getting the total number of elements matched by the locator
    // count() returns how many elements match the locator
    // await is required because count() returns a Promise<number>
    
    
    console.log("Number of Computer related products:",productsCount);
    // Printing the number of matched elements in the console
    // This helps verify how many products were located during test execution
    
    
    expect(productsCount).toBeGreaterThan(0);
    // Assertion to ensure that at least one computer-related product exists
    // toBeGreaterThan(0) checks that the count is greater than zero
    // This validation ensures the locator is working correctly and products are present
    
    
    
    console.log(await products.first().textContent());
    // Retrieving the text content of the first matched product element
    // first() is used because the locator matches multiple elements and textContent() works only on a single element
    // textContent() returns the visible text inside the HTML element
    // await is required because textContent() returns a Promise<string>

    //XPath contains() Function
    /*
    Syntax:
            //tagname[contains(@attribute,'value')] -->Example: //input[contains(@id,'user')]
    contains() is used when the attribute value contains partial text.
    Helpful when dynamic values change slightly but part of the value remains constant.
    It checks whether the attribute includes the given substring anywhere inside it.

    */

    //XPath contains() Function
    /*
    Syntax:
           //tagname[starts-with(@attribute,'value')] --> Example: //input[starts-with(@id,'user')]
    starts-with() is used when the attribute value starts with specific text.
    Useful when IDs or classes are dynamic but begin with a fixed prefix.
    sIt checks whether the attribute begins with the given substring.

    */


}
)