import {Locator,Page} from "@playwright/test";
export class DashboardPage{

    private page:Page;
    private profilePic:Locator;
    private aboutCTA : Locator;
    
//  await page.getByAltText("profile picture").click();
//  await page.getByText("About",{exact:true}).click();

    constructor(page:Page)
    {
        this.page=page;
        this.profilePic=page.getByAltText("profile picture");
        this.aboutCTA= page.getByText("About",{exact:true})
       
    }

    async clickProfilePic()
    {
        await this.profilePic.click();
    }

     async clickAboutCTA()
    {
        await this.aboutCTA.click();
    }

}