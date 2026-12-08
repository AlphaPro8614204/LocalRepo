const {test,expect} = require('@playwright/test')

test('LoginPagePractice', async ({ page }) => {

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

const userName = page.locator("#username")  
const passWord = page.locator("#password")
const signIn = page.locator("#signInBtn")
const incorrectUsernamePassword = page.locator(".alert-danger")
const radioButton = page.locator(".checkmark")
const okayButton = page.locator("#okayBtn");
const dropDown = page.locator(".form-control").nth(2)
const termsButton = page.locator("#terms")
const blinkLink1 = page.locator("[href*=documents-request]")
const blinkLink2 = page.locator("[href*= 'techsmarthire']")




const [newPage1] = await Promise.all([
    page.context().waitForEvent('page'),
    blinkLink1.click()
]);

await newPage1.waitForLoadState();

await blinkLink2.scrollIntoViewIfNeeded();

await blinkLink2.click({ force: true });

await page.waitForTimeout(2000);

console.log('Pages:', page.context().pages().length);

for (const p of page.context().pages()) {
    console.log(p.url());
}








// const [newPage1] = await Promise.all([
// page.context().waitForEvent('page'),
// blinkLink1.click(),

// ]
// )

// newPage1.waitForLoadState()
// await blinkLink2.scrollIntoViewIfNeeded();


// const[newPage2] = await Promise.all([
// page.context().waitForEvent('page'),
// blinkLink2.click({ force: true })
// ]
// )

// const text = await newPage1.locator("[href*='mentor@rahulshettyacademy.com']").textContent()
// const domain = text.split('@')[1].split(' ')[0];

//const techSmartHireLogo = newPage2.locator("[alt= 'techSmartHire Logo']");
//const techSmartHire = newPage2.locator("//h2[text()='Welcome to TechSmartHire!']")

const techSmart = await techSmartHireLogo.textContent();
console.log("techSmart")
await page.pause();

const title = await page.title()
console.log(title)

await userName.fill("f");
await passWord.fill("f");
await signIn.click();
await expect(incorrectUsernamePassword).toContainText('Incorrect username/password.')







await userName.fill(domain);
await passWord.fill("Learning@830$3mK2");
await radioButton.nth(1).click();
console.log(await radioButton.nth(1).isChecked())
await expect(radioButton.nth(1)).toBeChecked();

await okayButton.click()
await dropDown.selectOption("Consultant")
await termsButton.click();
await expect(termsButton).toBeChecked();
await termsButton.uncheck();
expect(await termsButton.isChecked()).toBeFalsy();

await signIn.click();


await page.pause();

}
)