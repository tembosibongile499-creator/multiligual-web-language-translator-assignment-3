  Multilingual Translation Web Application

 This application allows users to translate text between English and French in real-time using the MyMemory API.

#Features

# Core Functionality
* Real-Time Translation:** Integrated "Debounce" logic to trigger translations 800ms after the user stops typing, reducing unnecessary API calls.
* Default State:** Automatically translates "Hello, how are you" from English to French on initial page load.
* Language Swap:** A dedicated "Exchange" button to flip the source and target languages and their respective text.
* Character Limit:** Strictly enforced 500-character limit with a dynamic visual counter.

#User Experience (UX)
* Text-to-Speech (TTS):** Listen to both the original and translated text using the Web Speech API.
* One-Click Copy:** Quickly copy input or output text to the clipboard.
* Responsive Design:** Fully optimized for desktop, tablet, and mobile viewing.

#Bonus Features Implemented
* Dark Mode: A persistent theme toggle (saved to `localStorage`) for comfortable nighttime use.
* Loading Indicators: Visual cues in the placeholder text while the API is fetching data.
* Error Handling: Graceful alerts if the translation service is unavailable.

# Tech Stack

* Frontend: HTML5, CSS3 (CSS Variables for Themeing)
* Logic: Vanilla JavaScript (ES6+)
* Icons: Font Awesome 6.0
* API:[MyMemory Translation API](https://mymemory.translated.net/doc/spec.php)



# Project Structure

├── index.html      Application structure and UI components
├── style.css       Layout, styling, and Dark Mode variables
├── script.js        API integration, debouncing, and event logic
└── README.md       Project documentation
