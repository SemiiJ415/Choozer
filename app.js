
/* DATA */
const decisionData = {
  food: {
    eatIn: [
      "Make tacos with whatever protein you have",
      "Throw together a quick stir fry",
      "Do a snack plate dinner",
      "Heat up leftovers + add a fresh side"
    ],
    eatOut: [
      "Try a new local spot",
      "Grab a quick drive-thru favorite",
      "Pick the closest place with good ratings",
      "Choose the last place someone recommended"
    ]
  },

  watch: {
    movie: [
      "Watch a comfort movie you love",
      "Pick the first movie on your watchlist",
      "Try a trending movie tonight",
      "Choose a random genre and scroll"
    ],
    tvShow: [
      "Watch one episode of something new",
      "Continue a show you paused months ago",
      "Rewatch a favorite series",
      "Try a mini-series under 8 episodes"
    ]
  },

  selfCare: {
    rest: [
      "Take a 20-minute nap",
      "Put your phone on Do Not Disturb",
      "Stretch for 5 minutes",
      "Drink some water and reset"
    ],
    beProductive: [
      "Tackle one easy task",
      "Clean one small area",
      "Plan tomorrow’s top three tasks",
      "Fold one load of laundry"
    ]
  },
    productivity: {
        now: [
      "Start with the smallest possible task.",
      "Set a 10-minute timer and begin.",
      "Do one step now so future you is grateful.",
      "Knock out something easy to build momentum."
    ],
        later: [
      "Schedule a specific time to do it.",
      "Put it in your reminders so you won’t forget.",
      "Prepare what you’ll need for later.",
      "Set a deadline to keep yourself accountable."
    ]
},
   fitness: {
        gym: [
      "Hit a quick 20-minute session — no pressure.",
      "Focus on two muscle groups today.",
      "Warm up lightly and do what feels good.",
      "Try a treadmill walk to get started."
    ],
        home: [
      "Do a 10-minute YouTube workout.",
      "Try stretching or yoga to loosen up.",
      "Do bodyweight exercises — no equipment needed.",
      "Walk around your neighborhood for a reset."
    ]
},
   social: {
        stayin: [
      "Have a chill night with music or a show.",
      "Journal or unwind in quiet mode.",
      "Order a snack and relax.",
      "Do something cozy in your space."
    ],
        goout: [
      "Go somewhere familiar and low-stress.",
      "Meet a friend for a quick hang.",
      "Treat yourself to a café run.",
      "Get some fresh air and change your scenery."
    ]
},
   style: {
        casual: [
      "Go for something comfy but cute.",
      "Wear your favorite relaxed go-to outfit.",
      "Try an effortless streetwear vibe.",
      "Choose something soft and breathable."
    ],
        dressy: [
       "Wear something that makes you feel confident.",
      "Go bold with accessories.",
      "Try a clean minimal look.",
      "Wear the outfit you’ve been saving."
    ]
},
   money: {
        save: [
     "Put a small amount aside — it still counts.",
      "Skip one small purchase today.",
      "Transfer money to savings right now.",
      "Think long-term before spending."
    ],
        spend: [
       "Treat yourself to something small.",
      "Buy something useful you’ve been needing.",
      "Only spend what fits your budget today.",
      "Choose an experience over an item."
    ]
},
   chores: {
        inside: [
     "Start with one small area — like a counter or one drawer.",
      "Put on music and clean for just 5 minutes.",
      "Do a quick reset: trash, dishes, surfaces.",
      "Tidy the space you’re in right now."
    ],
        outside: [
      "Clean all the trash out of your car.",
      "Take out the trash.",
      "Get a car wash."
    ]
},
   fun: {
        relax: [
     "Put on calming music and unwind.",
      "Watch something comforting and chill.",
      "Take a warm shower or bath.",
      "Do something cozy like reading or journaling."
    ],
        active: [
       "Go for a short walk outside.",
      "Dance around to your favorite songs.",
      "Do a hobby that gets you moving.",
      "Try something creative like drawing or filming a short video."
    ]
}


};

/* RANDOM PICK */
function getRandomSuggestion(category, option) {
  const list = decisionData[category][option];
  return list[Math.floor(Math.random() * list.length)];
}

/* SAVE LAST CHOICE */
function saveLastChoice(data) {
  localStorage.setItem("lastChoice", JSON.stringify(data));
}

/* LOAD LAST CHOICE */
function loadLastChoice() {
  return JSON.parse(localStorage.getItem("lastChoice"));
}

/* FAVORITES */
function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorites(list) {
  localStorage.setItem("favorites", JSON.stringify(list));
}

function addFavorite(text) {
  const favs = getFavorites();
  if (!favs.includes(text)) {
    favs.push(text);
    saveFavorites(favs);
    displayFavorites();
  }
}

function clearFavorites() {
  localStorage.removeItem("favorites");
  displayFavorites();
}

/* DISPLAY FAVORITES */
function displayFavorites() {
  const list = getFavorites();
  const container = document.getElementById("favoritesList");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p style='opacity:0.6;'>No favorites yet.</p>";
    return;
  }

  list.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("favorite-item");
    div.textContent = item;
    container.appendChild(div);
  });
}

/* MAIN CHOICE FUNCTION */
function choose(category, option) {
  const suggestion = getRandomSuggestion(category, option);

  document.getElementById("result").innerHTML = `
      <span class="label">Your Suggestion:</span>
      ${suggestion}
      <button class="favorite-btn" onclick="addFavorite('${suggestion.replace(/'/g, "\\'")}')">♡</button>
  `;

  const lastChoice = { category, option, suggestion };
  saveLastChoice(lastChoice);
  displayLastChoice();
}

/* DISPLAY LAST CHOICE ON START */
function displayLastChoice() {
  const last = loadLastChoice();
  const box = document.getElementById("lastChoice");

  if (!last) {
    box.innerHTML = "<span class='label'>Last Choice:</span> None yet!";
    return;
  }

  box.innerHTML = `
      <span class="label">Last Choice:</span>
      Category: <strong>${last.category}</strong><br>
      Option: <strong>${last.option}</strong><br>
      Suggestion: ${last.suggestion}
  `;
}

/* INIT */
window.onload = () => {
  displayFavorites();
  displayLastChoice();
};
