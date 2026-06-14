// Test script for Joke Generator
const { getRandomJoke, displayJoke } = require('./index.js');

/**
 * Test different joke types and categories
 */
async function runTests() {
  console.log('🧪 Running Joke Generator Tests\n');
  
  const tests = [
    { name: 'Single Joke', type: 'single', category: 'any' },
    { name: 'Two-Part Joke', type: 'twopart', category: 'any' },
    { name: 'Programming Joke', type: 'any', category: 'Programming' },
    { name: 'Knock-Knock Joke', type: 'twopart', category: 'Knock-Knock' },
    { name: 'General Joke', type: 'any', category: 'General' }
  ];
  
  for (const test of tests) {
    try {
      console.log(`\n📝 Test: ${test.name}`);
      console.log(`   Type: ${test.type}, Category: ${test.category}`);
      
      const joke = await getRandomJoke(test.type, test.category);
      displayJoke(joke);
      
      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`❌ Test failed: ${error.message}\n`);
    }
  }
  
  console.log('✅ All tests completed!');
}

// Run tests
runTests();
