const{test,expect}=require('@playwright/test')

test("verifying page title",async function({page}){
    await page.goto("https://www.google.com")
    const url=await page.url()
    const title=await page.title()
    await expect(page).toHaveTitle("Googl")



})