const{test,expect}=require('@playwright/test');
 
const jsondata=JSON.parse(JSON.stringify(require("../testdata.json")))
test("testdatasample",async({page})=>{
    
    await page.goto("https://auth.qacri.com/login?app=hrms")
    await page.locator("//input[@name='email_or_mobile']").fill(jsondata.username)
    await page.getByRole("Button","Next").click()
    await page.locator("//input[@type='password']").fill(jsondata.password)
    await page.locator("#login_form_btn").click()
    await page.pause()


}
)