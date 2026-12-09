//code to login to the leaftaps application and iterate all the values from industry dropdown


import {test} from "@playwright/test"

test ("leaftap login", async ({page}) => {

    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.getByLabel('Username').fill("democsr2")
    await page.getByLabel('Password').fill("crmsfa")
    await page.getByRole('button',{name:"Login"}).click()
    await page.locator(".crmsfa").click()
    await page.locator("//a[text()='Create Lead']").click()
    await page.locator("[id='createLeadForm_industryEnumId']").first().selectOption({label:"Media"})  // to check one value is selected using label
    await page.selectOption("[id='createLeadForm_industryEnumId']",{index:3})            // to check - direct selectoption behaviour using index
    const industryValuesCount= await page.locator('#createLeadForm_industryEnumId>option').count()      //to check the values count
    console.log(industryValuesCount)
    const values=await page.locator('#createLeadForm_industryEnumId>option').allInnerTexts()   // convert the values into array and stored in variable
                                
    for (let i=0; i<industryValuesCount; i++) {                               // iterate and print the values
       console.log(values[i])                                             
    }





    


})