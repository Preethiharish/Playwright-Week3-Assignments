// To skip the login page , using Storage state method

import {expect, test} from"@playwright/test"

test.use ({
    storageState: "utils/leaftaplogin.json"
})

test ("Leaftap login Skip", async ({page}) => {
// await expect(page).toHaveURL(https://leaftaps.com/opentaps/control/login)
await page.goto("https://leaftaps.com/opentaps/control/login")
await page.locator(".crmsfa").click()

})

