exports.signInpage= class signInpage{
    constructor(page)
    {this.page=page;
        this.mobileinput= page.getByRole('textbox', { name: 'Enter mobile number or email' })
        this.continue= page.locator('input[type="submit"]')

    }

    async enterMobileNumber(mobileNumber)
{
    await this.mobileinput.fill('2222444445');
    await this.continue.click();
    await this.page.waitForTimeout(5000);
}
}
