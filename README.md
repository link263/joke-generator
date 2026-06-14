## 🎭 Random Joke Generator

A Node.js joke generator that fetches random jokes from the **JokeAPI** external API. Supports multiple joke types, categories, and display formats.

### Features

✨ **Multiple Joke Types**
- Single-line jokes
- Two-part jokes (setup + punchline)
- Random jokes

📚 **Multiple Categories**
- General
- Programming
- Knock-Knock
- Any (random category)

🎨 **Formatted Output**
- Clean, readable joke display
- Category information
- Emoji-enhanced console output

### Installation

1. Clone the repository:
```bash
git clone https://github.com/link263/joke-generator.git
cd joke-generator
```

2. No dependencies required! (Uses only Node.js built-in `https` module)

### Usage

#### Run the Main Generator
```bash
npm start
# or
node index.js
```

This will fetch and display 7 different jokes with various types and categories.

#### Using as a Module
```javascript
const { getRandomJoke, displayJoke } = require('./index.js');

// Get a random joke
const joke = await getRandomJoke();
displayJoke(joke);

// Get a specific type and category
const programmingJoke = await getRandomJoke('any', 'Programming');
displayJoke(programmingJoke);

// Get a two-part joke
const twoPartJoke = await getRandomJoke('twopart');
displayJoke(twoPartJoke);
```

#### Run Tests
```bash
npm test
# or
node test.js
```

### API Reference

#### `getRandomJoke(type, category)`

Fetches a random joke from JokeAPI.

**Parameters:**
- `type` (string, optional): `'single'`, `'twopart'`, or `'any'` (default: `'any'`)
- `category` (string, optional): `'General'`, `'Programming'`, `'Knock-Knock'`, or `'any'` (default: `'any'`)

**Returns:** Promise that resolves to a joke object

**Example:**
```javascript
const joke = await getRandomJoke('twopart', 'Programming');
console.log(joke);
```

#### `displayJoke(joke)`

Displays a joke in a formatted way.

**Parameters:**
- `joke` (Object): Joke object returned from API

**Example:**
```javascript
displayJoke(joke);
// Output:
// 🎭 ==================================================
// SETUP:
// Why do programmers prefer dark mode?
// 
// PUNCHLINE:
// Because light attracts bugs!
// 
// Category: Programming
// ==================================================
```

### Joke Object Structure

**Single Joke:**
```json
{
  "type": "single",
  "joke": "Why do programmers prefer dark mode? Because light attracts bugs!",
  "category": "Programming"
}
```

**Two-Part Joke:**
```json
{
  "type": "twopart",
  "setup": "Why do programmers prefer dark mode?",
  "delivery": "Because light attracts bugs!",
  "category": "Programming"
}
```

### Available Categories

- `General` - General jokes
- `Programming` - Programming and coding jokes
- `Knock-Knock` - Knock-knock jokes
- `Any` - Random from all categories

### Error Handling

The generator includes built-in error handling:

```javascript
try {
  const joke = await getRandomJoke();
  displayJoke(joke);
} catch (error) {
  console.error('Error fetching joke:', error.message);
}
```

### External API

This project uses the **[JokeAPI](https://jokeapi.dev/)** - a free, open-source joke API.

- **Base URL:** `https://v2.jokeapi.dev`
- **No authentication required**
- **Rate limits:** Generous for personal use

### Requirements

- **Node.js** >= 12.0.0
- **Internet connection** (to fetch jokes from API)

### License

MIT - Free to use and modify

### Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

### Author

Created by **link263**

---

**Enjoy the laughs! 😄**
