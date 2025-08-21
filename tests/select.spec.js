const{test,expect}=require('@playwright/test')

test("selecting singleselect options",async({page})=>{
await page.goto("https://freelance-learn-automation.vercel.app/signup")
//await page.locator('#state').selectOption({label:'Goa'})
//await page.locator('//select[@name="state"]').selectOption({value:'Andhra Pradesh'})

await page.locator('//select[@name="state"]').selectOption({index:4})
await page.waitForTimeout(5000)
const pagecontent=await page.locator('//select[@name="state"]').textContent()
console.log(pagecontent)

if (pagecontent.includes("Andhra Pradesh"))

    console.log("the name is present")
    
else 
    console.log("the name is not present")

let state=await page.$('#state')
let allelements=await state.$$('option')
let ddstatus=false
for(let i=0;i<allelements.length;i++){
    let element=allelements[i]
    let value=await element.textContent()
    console.log("the values from dropdown is"+ value)
if  (value.includes('Rajasthan'))
    ddstatus=true
    console.log("Rajasthan")
    break;

}
await expect(ddstatus).toBeTruthy

await page.locator('#hobbies').selectOption([Swimming,Playing])
})