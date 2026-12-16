import { test as base ,Page,expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.spec';

export type Loginfixture={

    loggedinpage:Page;
}

export const test=base.extend<Loginfixture> ({
    loggedinpage: async ({page},use)=>{

    const loginpage=new LoginPage(page);
     await loginpage.enterUrl("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
 await loginpage.loginToApp("Admin","admin123");
 expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
 await use(page);

}
})








