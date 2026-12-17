/**
 * Deck Composer - Initial Data & Logic
 * 
 * Note: Not connected to the DOM yet as requested.
 */

// Detailed database of cards scaled appropriately
const cards = [

    /* ====================================================
       🟡 FUN CATEGORY (Playful, hypothetical, light)
       ==================================================== */
    {
        question: "If you could only eat one food for the rest of your life, what would it be?",
        category: "fun",
        intensity: 1
    },
    {
        question: "What's the most embarrassing phase you went through in middle school?",
        category: "fun",
        intensity: 2
    },
    {
        question: "If you were a pro wrestler, what would your entrance theme song be?",
        category: "fun",
        intensity: 1
    },
    {
        question: "What's a conspiracy theory you actually kind of secretly believe?",
        category: "fun",
        intensity: 2
    },
    {
        question: "If you could instantly master one instrument, which would you pick?",
        category: "fun",
        intensity: 1
    },
    {
        question: "What's the absolute weirdest random fact you know?",
        category: "fun",
        intensity: 2
    },
    {
        question: "If animals could talk, which species do you think would be the rudest?",
        category: "fun",
        intensity: 1
    },
    {
        question: "What is your most toxic trait when playing board games?",
        category: "fun",
        intensity: 3
    },
    {
        question: "If you had to survive a zombie apocalypse using only the items in this room, how long do you last?",
        category: "fun",
        intensity: 2
    },
    {
        question: "What's an incredibly common thing you've never actually done?",
        category: "fun",
        intensity: 1
    },
    {
        question: "Which fictional universe would you most want to live in?",
        category: "fun",
        intensity: 1
    },
    {
        question: "What's the absolute worst movie you've ever paid to see in a theater?",
        category: "fun",
        intensity: 2
    },
    {
        question: "If you had a warning label tattooed on your forehead, what would it say?",
        category: "fun",
        intensity: 3
    },
    {
        question: "What's the most useless talent you possess?",
        category: "fun",
        intensity: 1
    },
    {
        question: "If you could swap lives with anyone for 24 hours, who would it be?",
        category: "fun",
        intensity: 2
    },


    /* ====================================================
       🟣 DEEP CATEGORY (Vulnerable, reflective, existential)
       ==================================================== */
    {
        question: "What's a belief you held strongly a year ago that you've changed your mind on?",
        category: "deep",
        intensity: 4
    },
    {
        question: "When was the last time you privately cried, and why?",
        category: "deep",
        intensity: 5
    },
    {
        question: "What's something you deeply regret not doing when you had the chance?",
        category: "deep",
        intensity: 4
    },
    {
        question: "What is the absolute hardest life lesson you've had to learn so far?",
        category: "deep",
        intensity: 5
    },
    {
        question: "What's a part of yourself that you're currently trying to heal?",
        category: "deep",
        intensity: 4
    },
    {
        question: "If you knew you only had one year left to live, what would you immediately stop doing?",
        category: "deep",
        intensity: 5
    },
    {
        question: "What's a trait you inherited from your parents that you're actively unlearning?",
        category: "deep",
        intensity: 4
    },
    {
        question: "What is your absolute biggest fear regarding your future?",
        category: "deep",
        intensity: 4
    },
    {
        question: "When do you feel the most misunderstood by the people around you?",
        category: "deep",
        intensity: 5
    },
    {
        question: "What's something you desperately want to achieve but secretly doubt you will?",
        category: "deep",
        intensity: 4
    },
    {
        question: "Who has caused you the most pain in life, and have you truly forgiven them?",
        category: "deep",
        intensity: 5
    },
    {
        question: "What is the biggest lie you currently tell yourself?",
        category: "deep",
        intensity: 4
    },
    {
        question: "When was a moment in your life you felt completely, truly at peace?",
        category: "deep",
        intensity: 3
    },
    {
        question: "What's a truth about yourself that you feel nobody really sees?",
        category: "deep",
        intensity: 4
    },
    {
        question: "If your teenage self could see you now, what would they be most proud of?",
        category: "deep",
        intensity: 3
    },


    /* ====================================================
       🔴 NAUGHTY CATEGORY (Spicy, rebellious, secrets)
       ==================================================== */
    {
        question: "What's the most unhinged impulsive thing you've done on a night out?",
        category: "naughty",
        intensity: 4
    },
    {
        question: "What is your strangest physical or emotional turn-on?",
        category: "naughty",
        intensity: 4
    },
    {
        question: "Have you ever been caught in a deeply compromising position?",
        category: "naughty",
        intensity: 5
    },
    {
        question: "What's a secret deeply wild fantasy you've never told any partner about?",
        category: "naughty",
        intensity: 5
    },
    {
        question: "Have you ever sent a risky text you immediately wished you could unsend?",
        category: "naughty",
        intensity: 3
    },
    {
        question: "What's the most scandalous location you've ever hooked up in?",
        category: "naughty",
        intensity: 5
    },
    {
        question: "What's your biggest 'guilty pleasure' when it comes to dating?",
        category: "naughty",
        intensity: 3
    },
    {
        question: "Have you ever secretly had a crush on a friend's partner or sibling?",
        category: "naughty",
        intensity: 4
    },
    {
        question: "What's the most bizarre, completely out-of-pocket rumor you've ever started or heard?",
        category: "naughty",
        intensity: 3
    },
    {
        question: "Have you ever kissed someone purely just to make someone else jealous?",
        category: "naughty",
        intensity: 4
    },
    {
        question: "What is your absolute favorite physical feature on someone else?",
        category: "naughty",
        intensity: 3
    },
    {
        question: "Have you ever dated someone you definitively knew was completely toxic for you?",
        category: "naughty",
        intensity: 4
    },
    {
        question: "What's the absolute boldest move you've ever made pursuing someone?",
        category: "naughty",
        intensity: 4
    },
    {
        question: "Have you ever completely faked an excuse to get out of a horrible date?",
        category: "naughty",
        intensity: 2
    },
    {
        question: "What was your most dramatic rebellious phase like?",
        category: "naughty",
        intensity: 3
    },


    /* ====================================================
       🟢 FRIENDSHIP CATEGORY (Appreciation, fun memories, truth)
       ==================================================== */
    {
        question: "What's something I do that you think I don't give myself enough credit for?",
        category: "friendship",
        intensity: 4
    },
    {
        question: "If I called you at 3 AM in a complete panic, what would you assume happened?",
        category: "friendship",
        intensity: 2
    },
    {
        question: "What's a funny quirk or habit I have that you always notice?",
        category: "friendship",
        intensity: 2
    },
    {
        question: "When was the exact moment you realized we were going to be good friends?",
        category: "friendship",
        intensity: 3
    },
    {
        question: "What is your absolute favorite core memory we've shared together?",
        category: "friendship",
        intensity: 3
    },
    {
        question: "If we were forced to go into business together, what strange company would we start?",
        category: "friendship",
        intensity: 1
    },
    {
        question: "What's a brutal truth about me that you sincerely think I need to hear?",
        category: "friendship",
        intensity: 5
    },
    {
        question: "In what specific subtle way do you think we are total opposites?",
        category: "friendship",
        intensity: 2
    },
    {
        question: "What do you honestly think is my absolute strongest personality trait?",
        category: "friendship",
        intensity: 3
    },
    {
        question: "If I were a character in a sitcom, what would my recurring catchphrase be?",
        category: "friendship",
        intensity: 1
    },
    {
        question: "What's something you think I've grown a lot in since we originally met?",
        category: "friendship",
        intensity: 4
    },
    {
        question: "If we committed a victimless crime together, who would get caught first and why?",
        category: "friendship",
        intensity: 2
    },
    {
        question: "What is one thing you admire about the way I handle stress or conflict?",
        category: "friendship",
        intensity: 4
    },
    {
        question: "What do you think is the biggest misconception strangers have about me?",
        category: "friendship",
        intensity: 3
    },
    {
        question: "How would you honestly describe my 'vibe' to someone who hasn't met me yet?",
        category: "friendship",
        intensity: 2
    },


    /* ====================================================
       ❤️ ROMANTIC CATEGORY (Love, connection, expectations)
       ==================================================== */
    {
        question: "What was the exact moment you realized you had genuine feelings for me?",
        category: "romantic",
        intensity: 4
    },
    {
        question: "What's a tiny, seemingly insignificant thing I do that constantly gives you butterflies?",
        category: "romantic",
        intensity: 3
    },
    {
        question: "What does your absolute ideal, perfect Sunday morning look like with a partner?",
        category: "romantic",
        intensity: 2
    },
    {
        question: "What is the sexiest non-physical trait a person can possibly have?",
        category: "romantic",
        intensity: 3
    },
    {
        question: "What's a boundary or dealbreaker in a relationship you will absolutely never compromise on?",
        category: "romantic",
        intensity: 4
    },
    {
        question: "How do you intuitively know when you're starting to actually fall in love with someone?",
        category: "romantic",
        intensity: 4
    },
    {
        question: "What's the most romantic thing someone has ever done for you in your entire life?",
        category: "romantic",
        intensity: 3
    },
    {
        question: "What is your primary 'love language' when successfully showing affection to others?",
        category: "romantic",
        intensity: 2
    },
    {
        question: "What do you think is the true key to maintaining passion in a long-term relationship?",
        category: "romantic",
        intensity: 4
    },
    {
        question: "If we could recreate our very first date right now, would you change anything about it?",
        category: "romantic",
        intensity: 3
    },
    {
        question: "What is something deeply vulnerable you find incredibly attractive in someone?",
        category: "romantic",
        intensity: 4
    },
    {
        question: "When you picture the rest of your life, what precise role does a partner play in it?",
        category: "romantic",
        intensity: 5
    },
    {
        question: "What is the absolute biggest fear you have when starting a fresh new relationship?",
        category: "romantic",
        intensity: 4
    },
    {
        question: "What's a song that always heavily reminds you of the feeling of falling in love?",
        category: "romantic",
        intensity: 2
    },
    {
        question: "What do you think is the absolute most underrated aspect of a serious relationship?",
        category: "romantic",
        intensity: 3
    }
];

/**
 * Returns a random card from a given array of cards.
 * @param {Array} cardsArray - The array to pick from.
 * @returns {Object} A random card object.
 */
function getRandomCard(cardsArray) {
    if (!cardsArray || cardsArray.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * cardsArray.length);
    return cardsArray[randomIndex];
}

/**
 * Filters the card database by specific category.
 * @param {String} categoryName - The category to filter by (e.g. 'deep', 'fun').
 * @returns {Array} Array of card objects matching the category.
 */
function getCardsByCategory(categoryName) {
    return cards.filter(card => card.category === categoryName);
}

/**
 * Calculates current length/count of any deck array.
 * @param {Array} deck - The user's constructed deck array.
 * @returns {Number} Number of cards.
 */
function calculateDeckCount(deck) {
    return deck.length;
}

// ==========================================
// DOM Elements (Connecting HTML to JavaScript)
// ==========================================

// 1. Find the button we want to click using its ID
const generateBtn = document.getElementById("generate-new-card");

// 2. Find the places on the screen where the text needs to change
const previewQuestion = document.getElementById("preview-question");
const previewCategory = document.getElementById("preview-category");

// 3. Grab all category buttons at once
const categoryButtons = document.querySelectorAll(".category-btn");

// 4. Grab the elements needed for our Deck logic
const addToDeckBtn = document.getElementById("add-to-deck");
const selectedCardsList = document.getElementById("selected-cards");
const currentCardCount = document.getElementById("current-card-count");
const emptyDeckMessage = document.getElementById("empty-deck-message");
const progressCircle = document.querySelector(".progress-circle"); // The ring visual
const clearAllBtn = document.getElementById("clear-all-cards"); // The reset button
const deckErrorMessage = document.getElementById("deck-error-message"); // Error text

// Global State (Remembering what we clicked and selected)
let currentCategory = "deep"; // Matches the default HTML active button
let currentPreviewCard = null; // Remembers what card is currently on screen
let selectedCards = []; // The active array storing the custom deck

// A handy dictionary object to map categories to their correct emojis
const categoryEmojis = {
    fun: "🙂",
    deep: "🌙",
    naughty: "🔥",
    friendship: "🫂",
    romantic: "❤️"
};

// ==========================================
// Event Listeners (Making things interactive)
// ==========================================

// --- Category Buttons Logic ---
categoryButtons.forEach(button => {
    button.addEventListener("click", function () {

        // 1. Strip the "active" style and state from ALL buttons
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false"); // Keeps things accessible
        });

        // 2. Add the "active" style to the ONE button we just clicked
        this.classList.add("active");
        this.setAttribute("aria-pressed", "true");

        // 3. Update our brain to know which category we want cards from now
        currentCategory = this.getAttribute("data-category");

        // 4. (Optional UX Polish) Automatically draw a new card when category changes
        generateBtn.click();
    });
});

// --- Generate Button Logic ---
generateBtn.addEventListener("click", function () {

    // 1. Filter the main deck so we only pick from the category the user clicked
    const filteredCards = getCardsByCategory(currentCategory);

    // 2. Pick a random card from ONLY that filtered mini-deck
    const randomCard = getRandomCard(filteredCards);

    if (randomCard) {
        // 3. Keep track of this card globally so we can "Add" it later
        currentPreviewCard = randomCard;

        // 4. Change the question text on the screen to match
        previewQuestion.textContent = randomCard.question;

        // 5. Look up the correct emoji
        const emoji = categoryEmojis[randomCard.category] || "✨";

        // Fix capitalization (e.g. "fun" -> "Fun")
        const capitalizedCategory = randomCard.category.charAt(0).toUpperCase() + randomCard.category.slice(1);

        // 6. Update the category badge label on the card
        previewCategory.innerHTML = `<span aria-hidden="true">${emoji}</span> ${capitalizedCategory}`;
    }
});

// ==========================================
// Deck Rendering Helpers
// ==========================================

function updateDeckCount() {
    // 1. Visually update the big number counter
    currentCardCount.textContent = calculateDeckCount(selectedCards);

    // 2. Calculate what percentage of 52 cards we currently have
    // (e.g. 13 cards / 52 max = 0.25 * 100 = 25%)
    const progressPercentage = (selectedCards.length / 52) * 100;

    // 3. Inject that percentage directly into our CSS variable to dynamically fill the donut shape
    progressCircle.style.setProperty("--progress-pct", `${progressPercentage}%`);

    // 4. Intelligently hide or show the empty state message
    if (selectedCards.length === 0) {
        if (emptyDeckMessage) emptyDeckMessage.style.display = "block";
    } else {
        if (emptyDeckMessage) emptyDeckMessage.style.display = "none";
    }
}

function renderSelectedCards() {
    // 1. Wipe out any currently rendered cards so we start with a clean slate
    const existingCards = selectedCardsList.querySelectorAll(".sidebar-card");
    existingCards.forEach(card => card.remove());

    // 2. Loop directly over our javascript array and rebuild the DOM
    selectedCards.forEach((card, index) => {
        const cardElement = document.createElement("div");
        cardElement.className = "sidebar-card";

        const emoji = categoryEmojis[card.category] || "✨";
        const capitalizedCategory = card.category.charAt(0).toUpperCase() + card.category.slice(1);

        cardElement.innerHTML = `
            <div class="sidebar-card-badge">
                <span aria-hidden="true">${emoji}</span> ${capitalizedCategory}
            </div>
            <p class="sidebar-card-text">${card.question}</p>
            <button class="remove-card-btn" aria-label="Remove card">✕</button>
        `;

        // 3. Connect the shiny new Remove button!
        const removeBtn = cardElement.querySelector(".remove-card-btn");
        removeBtn.addEventListener("click", function () {
            // Cut exactly this card completely out of the javascript array
            selectedCards.splice(index, 1);

            // Re-render everything from scratch so the UI and Array perfectly match
            renderSelectedCards();
            updateDeckCount();
        });

        // 4. Drop it onto the screen
        selectedCardsList.appendChild(cardElement);
    });
}

// Error Message Helper
let errorHideTimer;
function showErrorMessage(msg) {
    if (!deckErrorMessage) return;
    deckErrorMessage.textContent = msg;
    deckErrorMessage.style.display = "block";

    // Reset timer so it doesn't flicker if they click fast multiple times
    clearTimeout(errorHideTimer);
    errorHideTimer = setTimeout(() => {
        deckErrorMessage.style.display = "none";
    }, 3000);
}

// --- Add to Deck Logic ---
addToDeckBtn.addEventListener("click", function () {
    // 1. Break out early if there is no card currently previewed
    if (!currentPreviewCard) return;

    // 2. Validation Check: Max 52 cards limit
    if (selectedCards.length >= 52) {
        showErrorMessage("Deck is full! Maximum 52 cards reached.");
        return;
    }

    // 3. Validation Check: Prevent exact duplicates
    const isDuplicate = selectedCards.some(card =>
        card.question === currentPreviewCard.question &&
        card.category === currentPreviewCard.category
    );

    if (isDuplicate) {
        showErrorMessage("This card is already inside your deck!");
        return;
    }

    // 4. Successfully passed tests: implicitly hide old errors
    if (deckErrorMessage) deckErrorMessage.style.display = "none";

    // 5. Add the actual data to our running javascript array
    selectedCards.push(currentPreviewCard);

    // 6. Hand over absolute control to our unified rendering functions
    renderSelectedCards();
    updateDeckCount();
});

// --- Clear All Cards Logic ---
clearAllBtn.addEventListener("click", function () {
    // 1. Brutally empty the javascript array
    selectedCards = [];

    // 2. Hand control to the unified render loop to clean the screen
    renderSelectedCards();
    updateDeckCount();
});
