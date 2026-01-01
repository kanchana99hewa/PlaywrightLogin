const { test, expect }  from '@playwright/test'

 
 test('login page',async ({page}) => {
     await page.goto ('https://demo.applitools.com/')
    
 })