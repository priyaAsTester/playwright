const{test,expect}=require('@playwright/test')
test.use({viewport:{width:1800,height:800}})
test("verifyingErrormessage",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.getByPlaceholder('Username').type('Admin',{delay:200})
await page.getByPlaceholder('Password').type('admin123456',{delay:200})
await page.getByRole('Button',{type:"submit"}).click();
const errormessage=await page.locator("//p[text()='Invalid credentials']").textContent();
await expect(errormessage.includes("invalid")).toBeTruthy
await expect(errormessage==="invalid credentials").toBeTruthy



})