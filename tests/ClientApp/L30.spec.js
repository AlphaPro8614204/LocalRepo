const { test, expect } = require('@playwright/test');

test('Client App', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();

    await page.waitForLoadState('networkidle');

    const products = page.locator(".card-img-top");
    const productName = page.locator(".card-body b");

    for (let i = 0; i < await productName.count(); i++) {

        const name = await productName.nth(i).textContent();

        if (name.trim() === "ZARA COAT 3") {
            console.log("ZARA COAT 3");
            break;
        }
    }
});
















// const {test,expect} = require('@playwright/test')


// test('Client App',async ({page}) =>
// {
// const products = await page.locator(".card-img-top")
// const productName = await page.locator(".card-body b")


// await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

// await page.locator("#userEmail").fill("anshika@gmail.com")
// await page.locator("#userPassword").fill("Iamking@000")
// await page.locator("#login").click();
// await page.waitForLoadState('networkidle')

// for(let i =0; i< product[i]; i++)
// {
    
// if(products.productName[i] == "ZARA COAT 3")
// {
//     console.log("ZARA COAT 3")
//     break;
// }

// }

// }
// )