
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteCategory = document.getElementById("quoteCategory");
const quoteCount = document.getElementById("quoteCount");

const categorySelect = document.getElementById("categorySelect");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const themeBtn = document.getElementById("themeBtn");
const autoBtn = document.getElementById("autoBtn");

const statusMessage = document.getElementById("statusMessage");
const today = document.getElementById("today");

let quotes = [];
let filteredQuotes = [];
let currentQuote = null;
let autoTimer = null;
let shownCount = 0;

// Display current date
today.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

// Load quotes from JSON file
async function loadQuotes() {
    try {
        const response = await fetch("quotes.json");

        if (!response.ok) {
            throw new Error("Unable to load quotes");
        }

        quotes = await response.json();
        filteredQuotes = [...quotes];

        showRandomQuote();

        statusMessage.textContent =
            quotes.length + " quotes loaded successfully.";

    } catch (error) {
        quoteText.textContent =
            "Small steps every day lead to progress.";

        quoteAuthor.textContent = "Daily Quote Generator";

        statusMessage.textContent =
            "Please run using VS Code Live Server.";

        console.error(error);
    }
}

// Generate random quote
function showRandomQuote() {

    if (filteredQuotes.length === 0) {
        quoteText.textContent = "No quotes found.";
        quoteAuthor.textContent = "Try another category";
        quoteCategory.textContent = "EMPTY";
        return;
    }

    let nextQuote = filteredQuotes[
        Math.floor(Math.random() * filteredQuotes.length)
    ];

    if (filteredQuotes.length > 1 &&
        currentQuote &&
        nextQuote.id === currentQuote.id) {

        nextQuote = filteredQuotes[
            (filteredQuotes.findIndex(
                q => q.id === currentQuote.id
            ) + 1) % filteredQuotes.length
        ];
    }

    currentQuote = nextQuote;
    shownCount++;

    quoteText.textContent = nextQuote.text;
    quoteAuthor.textContent = "— " + nextQuote.author;

    quoteCategory.textContent =
        nextQuote.category.toUpperCase();

    quoteCount.textContent =
        "Displayed " + shownCount;

    const card = document.querySelector(".quote-card");

    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "fadeIn .65s ease both";
}

// Filter quotes by category
function filterByCategory() {

    const selected = categorySelect.value;

    filteredQuotes = selected === "All"
        ? [...quotes]
        : quotes.filter(
            quote => quote.category === selected
        );

    showRandomQuote();

    statusMessage.textContent =
        "Showing quotes from " + selected;
}

// Change theme
function toggleTheme() {

    document.body.classList.toggle("dark");

    themeBtn.textContent =
        document.body.classList.contains("dark")
        ? "Use Light Theme"
        : "Change Theme";
}

// Automatic quote generator
function toggleAutoPlay() {

    if (autoTimer) {

        clearInterval(autoTimer);
        autoTimer = null;

        autoBtn.textContent = "Start Auto Play";

        statusMessage.textContent =
            "Automatic quotes stopped.";

    } else {

        autoTimer = setInterval(
            showRandomQuote, 7000
        );

        autoBtn.textContent = "Stop Auto Play";

        statusMessage.textContent =
            "New quote every 7 seconds.";
    }
}

// Event handling
newQuoteBtn.addEventListener(
    "click", showRandomQuote
);

categorySelect.addEventListener(
    "change", filterByCategory
);

themeBtn.addEventListener(
    "click", toggleTheme
);

autoBtn.addEventListener(
    "click", toggleAutoPlay
);

// Start application
loadQuotes();
