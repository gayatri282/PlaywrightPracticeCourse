import test from "@playwright/test"


test('Tags', {
    tag: ['@smoke', '@regression'],
    annotation: [
        { type: 'issue', description: 'https://jira.com/987' },
        { type: 'test', description: 'flaky test' }
    ], 
},
    async ({ }) => {
        test.fixme(); //will skip the test
        console.log("test");
    })