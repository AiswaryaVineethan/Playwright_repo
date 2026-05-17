import{test,expect} from '@playwright/test'
import { request } from 'node:http'
test('get Request - Fetch Users', async({request})=>{
    const response=await request.get('https://jsonplaceholder.typicode.com/users')
    expect(response.ok()).toBeTruthy()//checks that if it is true(response.ok means response code 200)
    const body=await response.json()//response data converted to json
    console.log(body)
    expect (body.length).toBeGreaterThan(0)
})



test('post Request - Create User', async({request})=>{
    const response=await request.post('https://jsonplaceholder.typicode.com/users',{
    data:{
        name:'Aiswarya',
        email:'abc23@gmail.com'
    }
    })
    expect(response.status()).toBe(201)
    const responsebody=await response.json()
    await console.log(responsebody)
})



test('Patch Request - update User', async({request})=>{
    const response=await request.patch('https://jsonplaceholder.typicode.com/users/11',{
    data:{
        email:'update@gmail.com'
    }
    })
    expect(response.status()).toBe(200)

})



test('put Request - entire user update', async({request})=>{
    const response=await request.put('https://jsonplaceholder.typicode.com/users/10',{
    data:{
        "id": 11,
    "name": "Clementina DuBuqueTest",
    "username": "Moriah.StantonQ",
    "email": "Rey.Padberg@karinaq.biz",
    "address": {
      "street": "Kattie Turnpikew",
      "suite": "Suite 198f",
      "city": "Lebsackburyw",
      "zipcode": "31428-22611",
      "geo": {
        "lat": "-38.23862",
        "lng": "57.22322"
      }
    },
    "phone": "024-648-38042",
    "website": "ambrose.nete",
    "company": {
      "name": "Hoeger LLCe",
      "catchPhrase": "Centralized empowering task-forcee",
      "bs": "target end-to-end modelse"
    }
    }
    })
    expect(response.status()).toBe(200)

})



test.only('Delete Request - Delete entire user update ', async({request})=>{
    const response=await request.delete('https://jsonplaceholder.typicode.com/users/11',{
 
    })
    expect(response.status()).toBe(200)

})