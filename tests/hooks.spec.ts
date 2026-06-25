import test from "@playwright/test";

//run once in this file
test.beforeAll(() => {
    console.log("Before all method");
})

//runs befor every test
test.beforeEach(() => {
    console.log("Before Each method");
})

test('test method @sanity', async ({ }) => {
    console.log("Test method");
})

test('test method1 @sanity', async ({ }) => {
    console.log("another test method");
})

// runs after every test
test.afterEach(() => {
    console.log("After Each method");
})

//runs once after 
test.afterAll(() => {
    console.log("After All method");
})