const{test,expect} = require('@playwright/test')

test('Client App Login', async({page})=> 
{

const email = "LK@gmail.com"
const productName = 'ZARA COAT 3'
const products = page.locator(".card-body")

await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
await page.locator("#userEmail").fill(email)
await page.locator("#userPassword").fill("Summerseason@123!")
await page.locator("#login").click();
await products.first().locator("b").waitFor()
//console.log(firstProduct)
await page.waitForLoadState('networkidle')

const titles = await page.locator(".card-body b").allTextContents();
console.log(titles)
const count = await products.count();
for(let i=0;i< count;i++)
{
if(await products.nth(i).locator("b").textContent() == productName)
{
    //add to cart 
    await products.nth(i).locator("text = Add To Cart").click();

    //console.log(text)
   // await page.pause()
    break;
}
}
//==============================================
//Items added in the Add to Cart is present or not 
//L31 - Add Assertions

await page.locator("[routerlink*= 'cart']").click();
await page.locator("div li").first().waitFor()

const bool = page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//For IsVisible method playwright do not support autowait 30 sec so we need to put waitFor() to support wait 
expect(bool).toBeTruthy();

//==============================
//L32- AutoSuggestive Dropdown option

await page.locator(".totalRow .btn-primary").click();

await page.locator("[placeholder*='Select Country']").pressSequentially("ind");

const dropdown = await page.locator(".ta-results")
await dropdown.waitFor()
const optionsCount = await dropdown.locator("button").count();

for(let i=0;i<optionsCount;i++)
{
  const text = await dropdown.locator("button").nth(i).textContent()
    if(text == " India")
    {
        await dropdown.locator("button").nth(i).click();
        break;
    }

}

//===============================================
//L34 - Complete E2E flow of Placing the order and grab the orderid

await expect(page.locator(".user__name [type='text']").first()).toHaveText(email)
await page.locator(".action__submit").click();

await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")

const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
console.log(orderId)
//==============================================================
//L36- Dynamically find the order 

await page.locator("button[routerlink*='myorders']").click();

const rows = await page.locator("tbody .ng-star-inserted")
//const rows = await page.locator("tbody tr")
await page.locator("tbody").waitFor();

const rowCount = await rows.count();
console.log("Number of rows:", rowCount);

for(let i = 0; i< rowCount; i++)
{
    const rowOrderId = await rows.nth(i).locator("th").textContent()
  
//await page.pause();
    if(orderId.includes(rowOrderId))
    {
        await rows.nth(i).locator("button").first().click();
        console.log("OrderID is", orderId);
        console.log("RowOrderID is", rowOrderId);
    break;
    }
await page.pause();

}
//await page.pause();
 const orderIdDetails = await page.locator(".col-text").textContent();

 expect(orderId.includes(orderIdDetails))

//await page.pause();
}

)


//textContent() -> this method has auto wait capabilities