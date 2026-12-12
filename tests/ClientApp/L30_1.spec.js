const{test,expect} = require('@playwright/test')

test('Client APP 3', async ({page}) =>
{
    const products =  page.locator(".card-body")
    const productName = "ZARA COAT 3"
    //const count =  await products.count()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();
 

       await page.locator(".card-body").first().waitFor();

         const count =  await products.count()
for(let i=0;i<count;++i)
{

if((await products.nth(i).locator("b").textContent()).trim() == productName)  
{
    await products.nth(i).locator("text=Add To Cart").click()
    console.log(products.nth(i).locator("b").textContent().trim)
    await page.pause();
    break
}


}


await page.pause()
}
)