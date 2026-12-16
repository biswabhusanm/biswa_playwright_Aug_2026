import {test,expect} from "@playwright/test";


let token:string;
test.beforeAll("validate create token", async ({request})=>{

      const response=await request.post('https://restful-booker.herokuapp.com/auth',{

        headers:{
           'Content-Type' : 'application/json',
       


        },
        data:{
    "username" : "admin",
    "password" : "password123"
}
      }

      
    
    )

   const responsebody= await response.json();
           token=responsebody.token;
    console.log(await response.json());
    console.log(responsebody.token)
    expect( response.status()).toBe(200);
    expect(response.ok).toBeTruthy();
 

       
})



test("validate create booking", async ({request})=>{

      const response=await request.post('https://restful-booker.herokuapp.com/booking',{

        headers:{
           'Content-Type' : 'application/json',
           


        },
        data:{
    "firstname" : "futureee",
    "lastname" : "iit",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
      }

      
    
    )

   const responsebody= await response.json();

    console.log(await response.json());
  
    expect( response.status()).toBe(200);
    expect(response.ok).toBeTruthy();
    expect(typeof  responsebody.bookingid).toBe('number');
    expect(responsebody.booking.depositpaid).toBe(true);


 

       
})






test("validate update booking", async ({request})=>{

      const response=await request.put('https://restful-booker.herokuapp.com/booking/2',{

        headers:{
           'Content-Type' : 'application/json',
           'Cookie' :'token='+token,
           


        },
        data:{
    "firstname" : "srk",
    "lastname" : "thomas",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
      }

      
    
    )

   const responsebody= await response.json();

    console.log(await response.json());
  
    expect( response.status()).toBe(200);
    expect(response.ok).toBeTruthy();
    expect(typeof  responsebody.firstname).toBe('string');
  


 

       
})



test.only("mocks api and dont call the real api", async ({ page }) => {
  // Mock the api call before navigating
  await page.route('https://demo.playwright.dev/api-mocking/api/v1/fruits', async (route) => {
    const json = [{ name: 'biswa playwright session', id: 21 }];
    await route.fulfill({ json });
  });
  // Go to the page
  await page.goto('https://demo.playwright.dev/api-mocking');

  // Assert that the Strawberry fruit is visible
  await expect(page.getByText('biswa playwright session')).toBeVisible();
});