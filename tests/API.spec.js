import {test,expect} from '@playwright/test';

test('API test',async ({request})=>
{
    const response=await request.post('https://restful-booker.herokuapp.com/booking',
    {data: {"firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"}
},
{ headers:{"Content-Type": "application/json"} });
await expect(response.status()).toBe(200);
const responseBody=await response.json();
expect(responseBody.bookingid).toBeTruthy();
let bookingdates=responseBody.booking.bookingdates;
console.log(bookingdates);

});