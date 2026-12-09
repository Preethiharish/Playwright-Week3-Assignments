// "To create a JSON file to save the browser's authentication state

import {test} from "@playwright/test"
//test.use({                                        //tried this to customize the page size 
  //  viewport:{width:1000, height:1000}
//})
                      
test("Storage state", async ({page}) =>{

   await page.goto("https://leaftaps.com")
   await page.locator("//input[@id='username']").fill("democsr2")
   await page.locator("//input[@id='password']").fill("crmsfa")
   await page.locator("//input[@type='submit']").click()
   console.log(page.url())                                                 // page.url is synchronous methods, so no need await
    await page.context().storageState({path: 'utils/leaftaplogin.json'})  //to create a json file using storage state method


})
