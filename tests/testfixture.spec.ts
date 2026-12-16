import {test} from "./fixtures/Loginfixturetest.spec";

test('test login fixture',async ({loggedinpage})=>{

    await loggedinpage.getByAltText("profile picture",{exact:true}).click();
    await loggedinpage.waitForTimeout(5000);


})

test('test login fixture 2',async ({loggedinpage})=>{

    await loggedinpage.getByAltText("About",{exact:true}).click();
    await loggedinpage.waitForTimeout(5000);


})
