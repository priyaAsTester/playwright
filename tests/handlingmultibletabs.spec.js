const{test, expect}=require('@playwright/test');

test("handlingmultipletabs",async({browser})=>{
        const context=await browser.newContext()
        const page=await context.newPage()
        page.goto("https://freelance-learn-automation.vercel.app/login")
        
const [newPage]=await Promise.all
    (
        [
    context.waitForEvent("page"),
    page.locator("(//a[contains(@href,'facebook')])[1]").click()


        ]
    )
await newPage.locator("//input[@id='_r_2_']").fill("priya@gmail.com")

}
)