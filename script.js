const fromText = document.querySelector(".from-text");
const toText = document.querySelector(".to-text");
const translateBtn = document.querySelector("#translate-btn");
const selectTag = document.querySelectorAll("select");
const icons = document.querySelectorAll(".row i");
const exchangeIcon = document.querySelector(".exchange");

// Set default value on load
window.addEventListener("load", () => {
    fromText.value = "Hello, how are you";
    translateData();
});

// Debounce Function for Real-Time Translation
let debounceTimer;
fromText.addEventListener("input", () => {
    document.getElementById("current-chars").innerText = fromText.value.length;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        if(fromText.value) translateData();
    }, 800); // Translates 800ms after user stops typing
});

function translateData() {
    let text = fromText.value;
    let translateFrom = selectTag[0].value;
    let translateTo = selectTag[1].value;
    if(!text) return;
    
    toText.placeholder = "Translating...";
    
    // MyMemory API uses "langpair" format: en|fr
    let apiUrl = `https://api.mymemory.translated.net/get?q=${text}&langpair=${translateFrom.split('-')[0]}|${translateTo.split('-')[0]}`;
    
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            toText.value = data.responseData.translatedText;
            toText.placeholder = "Translation";
        })
        .catch(() => {
            alert("Error with translation API");
        });
}

// Translate Button Click
translateBtn.addEventListener("click", translateData);

// Switch Language Logic
exchangeIcon.addEventListener("click", () => {
    let tempText = fromText.value;
    fromText.value = toText.value;
    toText.value = tempText;

    let tempLang = selectTag[0].value;
    selectTag[0].value = selectTag[1].value;
    selectTag[1].value = tempLang;
});

// Icons: Copy and Speech
icons.forEach(icon => {
    icon.addEventListener("click", ({target}) => {
        if(target.classList.contains("fa-copy")) {
            if(target.id == "from") {
                navigator.clipboard.writeText(fromText.value);
            } else {
                navigator.clipboard.writeText(toText.value);
            }
        } else {
            let utterance;
            if(target.id == "from") {
                utterance = new SpeechSynthesisUtterance(fromText.value);
                utterance.lang = selectTag[0].value;
            } else {
                utterance = new SpeechSynthesisUtterance(toText.value);
                utterance.lang = selectTag[1].value;
            }
            speechSynthesis.speak(utterance);
        }

    });
});
const modeToggle = document.querySelector(".dark-mode-toggle");

modeToggle.addEventListener("click", () => {
    console.log("Toggle clicked!"); // Check your console for this
    document.body.classList.toggle("dark-mode");
    
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    
    // Update icon manually to be sure
    const icon = modeToggle.querySelector("i");
    if(isDark) {
        icon.className = "fas fa-sun";
    } else {
        icon.className = "fas fa-moon";
    }
});