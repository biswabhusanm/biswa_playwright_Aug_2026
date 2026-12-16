import {test as teardown} from "@playwright/test";

teardown("verify global teardown",async ({page})=>{
    
    
   
   
   console.log("this is global teardown")

})