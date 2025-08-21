const{test,expect}=require("@playwright/test")

test("verifying the login",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.getByPlaceholder('Username').fill('Admin')
await page.getByPlaceholder('Password').fill('admin123')
await page.getByRole('Button',{type:"submit"}).click();
await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
await page.getByAltText('profile picture').first().click()
await page.getByText('Logout').click()
await page.close()

})