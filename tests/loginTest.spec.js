import {test, expect,beforeEach} from '@playwright/test';
import {EntryPage} from '../Pages/EntryPage.js';
import {signInpage} from '../Pages/SignInpage.js';
import data from './utils/data.json';

beforeEach(async ({ page }) => {
const entryPage = new EntryPage(page);
await entryPage.clickSignIn();
});
for(const d of data){
test(`sample - ${d.mobileNumber}`, async ({ page }) => {

    const entryPage = new EntryPage(page);
    const signInPage = new signInpage(page);

    
    await entryPage.clickSignInButton();
    await signInPage.enterMobileNumber(d.mobileNumber);
    
    
});
}