// import { Builder, By, until } from 'selenium-webdriver';
// import { Options } from 'selenium-webdriver/chrome.js';  // Correct import for Chrome options

// const driver = new Builder().forBrowser('chrome').setChromeOptions(new Options()).build();

// (async () => {
//   try {
//     await driver.get('http://localhost:5173/auth'); // Adjust URL to your app's URL
//     await driver.findElement(By.id('email')).sendKeys('test1@gmail.com');
//     await driver.findElement(By.id('password')).sendKeys('123456');
//     await driver.findElement(By.css('button[type="submit"]')).click();
    

//     await driver.wait(until.urlContains('/'), 5000); // Adjust to your success page URL
//     console.log('✅ Login test passed');
//   } catch (err) {
//     console.error('❌ Login test failed:', err);
//   } finally {
//     await driver.sleep(5000);
//     await driver.quit();
//   }
// })();


// import { Builder, By, until } from 'selenium-webdriver';
// import { Options } from 'selenium-webdriver/chrome.js';

// const options = new Options();
// const driver = new Builder().forBrowser('chrome').setChromeOptions(options).build();


// async function loginTestValid() {
//   try {
//     await driver.get('http://localhost:5173/auth');
//     await driver.findElement(By.id('email')).sendKeys('test1@gmail.com');
//     await driver.findElement(By.id('password')).sendKeys('123456');
//     await driver.findElement(By.css('button[type="submit"]')).click();

//     // Wait for successful login (URL changes or page content)
//     await driver.wait(until.urlContains('/events'), 5000); // Adjust the URL for your success page
//     console.log('✅ test1 passed');
//   } catch (err) {
//     console.log('❌ test1 failed');
//   }
// }

// // Test 2: Invalid password

// async function loginTestValid2() {
//   try {
//     await driver.get('http://localhost:5173/events');

//     await driver.wait(until.elementLocated(By.id('eventName')), 5000);

//     await driver.findElement(By.id('eventName')).sendKeys('musical hela');
//     await driver.findElement(By.id('eventDescription')).sendKeys('this is musical show');
//     await driver.findElement(By.id('eventDate')).sendKeys('2025-05-0222ss');
//     await driver.findElement(By.id('eventTime')).sendKeys('18:00 PM');
//     await driver.findElement(By.id('location')).sendKeys('SLIIT');
//     await driver.findElement(By.id('ticketPrice')).sendKeys('500');

//     await driver.findElement(By.css('body')).click(); // Trigger blur events
//     await driver.sleep(500); // Allow any JS logic to run

//     await driver.findElement(By.css('button[type="submit"]')).click();

//     await driver.sleep(3000); // Wait for backend call

//     console.log('✅ test2 passed');
//   } catch (err) {
//     console.error('❌ test2 failed', err);
//   }
// }



// // Run all the test cases
// async function runAllTests() {
//   await loginTestValid();
//   await driver.sleep(5000); 
//   await loginTestValid2();
  
  
//   await driver.quit();
// }

// // Run the tests
// runAllTests();

import { Builder, By, Key, until } from 'selenium-webdriver';
import assert from 'assert';

describe('Testcase1', function() {
  this.timeout(30000);
  let driver;
  let vars;
  beforeEach(async function() {
    driver = await new Builder().forBrowser('chrome').build();
    vars = {};
  });
  afterEach(async function() {
    await driver.quit();
  });
  it('Testcase 2', async function() {
    await driver.get("http://localhost:5173/auth")
    await driver.manage().window().setRect({ width: 1552, height: 832 })
    await driver.sleep(1000);
    await driver.findElement(By.css(".bg-indigo-800")).click()
    await driver.findElement(By.linkText("Login/Register")).click()
    await driver.findElement(By.id("email")).click()
    await driver.sleep(1000);
    await driver.findElement(By.id("email")).sendKeys("test1@gmail.com")
    await driver.sleep(1000);
    await driver.findElement(By.id("password")).click()
    await driver.sleep(1000);
    await driver.findElement(By.id("password")).sendKeys("123456")
    await driver.sleep(1000);
    await driver.findElement(By.css(".border-transparent")).click()
    await driver.sleep(1000);
    await driver.wait(until.urlIs("http://localhost:5173/"), 5000);
    
   
  })
});
