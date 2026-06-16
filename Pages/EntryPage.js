exports.EntryPage= class EntryPage{
 constructor(page)
 {
    this.page=page;
    this.signInLink=page.locator(':text("Hello, sign in")');
    this.signInbutton=page.getByText('Sign in', { exact: true });
    }

async clickSignIn()
{
 await this.page.goto('https://www.amazon.in/');
}

async clickSignInButton()
{
    await this.signInLink.click();
    //await this.signInbutton.click();
}
}