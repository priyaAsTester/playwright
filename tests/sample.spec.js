const{test,expect}=require('playwright/test')


test.skip("test1",async function ({page}){
expect(10).toBe(100)})

test("test2",async function({page}){
    expect(100).toBe(100)})


test("test3",async function({page}){
    expect("sabaripriya").toContain("priya")
    expect(true).toBeTruthy

})

test("test4",async function({page}){
    expect("sabaripriya".includes("priya")).toBeTruthy
    expect(true).toBeTruthy
})