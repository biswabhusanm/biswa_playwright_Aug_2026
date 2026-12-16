import {Locator,Page} from "@playwright/test";
export class LoginPage{

    private page:Page;
    private username:Locator;
    private password : Locator;
    private loginCTA : Locator;


    constructor(page:Page)
    {
        this.page=page;
        this.username= page.getByPlaceholder('Username');
        this.password= page.getByPlaceholder('Password');
        this.loginCTA= page.getByRole('button', { name: 'Login' });
    }

    async loginToApp(username:string,password:string)
    {
        await this.username.clear();
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginCTA.click();

    }

    async enterUrl(url:string)
    {
        await this.page.goto(url);
    }

}