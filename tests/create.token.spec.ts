import { test, expect } from '@playwright/test';

test.describe('API restful booker', () => {

  test('Auth - Create Token', async({ request }) => {

    const response = await request.post(`https://restful-booker.herokuapp.com/auth`, {

      headers: {'Content-Type': 'application/json'},
      data: {
            username : 'admin',
            password : 'password123'
          }
    });

    expect (response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const data  = await response.json();
    console.log(data);

    expect(typeof data).toBe('object');

    expect (data.token).toBeDefined();
    
  });
});