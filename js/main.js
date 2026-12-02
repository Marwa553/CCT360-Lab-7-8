// I used ChatGPT for JavaScript assistance, understanding
// the code, and checking for errors.
// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
// Change the page heading
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe - Food & Drinks";

// Select the welcome note and its button
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

// Show or hide the welcome note
noteBtn.addEventListener("click", function () {
    const isHidden = note.classList.toggle("d-none");

    noteBtn.textContent = isHidden ? "Show note" : "Hide note";
    noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Select the theme button and HTML element
const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

// Switch between light and dark mode
themeBtn.addEventListener("click", function () {
    const isDark = html.getAttribute("data-bs-theme") === "dark";

    if (isDark) {
        html.setAttribute("data-bs-theme", "light");
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed", "false");
    } else {
        html.setAttribute("data-bs-theme", "dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", "true");
    }
});
// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
// Return the correct price label
function priceLabel(price) {
    if (price === 0) {
        return "Free";
    } else if (price < 5) {
        return "Under $5";
    } else {
        return `$${price}`;
    }
}

// Create the HTML for one menu card
function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <div class="card h-100">
                <div class="card-body">
                    <h2 class="h5">${item.title}</h2>
                    <p>${item.category}</p>
                    <p>${priceLabel(item.price)}</p>
                    <button type="button"
                        class="btn btn-outline-primary save-btn"
                        data-id="${item.id}"
                        aria-pressed="false">
                        Save
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Display all menu cards
const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");
// Store the IDs of saved menu items
const savedItems = new Set();
const savedCount = document.querySelector("#savedCount");

// Handle Save and Saved button clicks
tourList.addEventListener("click", function (event) {
    const button = event.target.closest(".save-btn");

    if (!button) {
        return;
    }

    const id = Number(button.dataset.id);

    if (savedItems.has(id)) {
        savedItems.delete(id);
        button.classList.remove("is-saved");
        button.textContent = "Save";
        button.setAttribute("aria-pressed", "false");
    } else {
        savedItems.add(id);
        button.classList.add("is-saved");
        button.textContent = "Saved";
        button.setAttribute("aria-pressed", "true");
    }

    savedCount.textContent = savedItems.size;
});
// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
// - One update() function: filter the items, draw them, update #count.
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
// - #searchBox (input event) sets query. Ignore capital letters.
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.
// Store the selected category and search text
let activeCategory = "All";
let query = "";

const filterButtons = document.querySelectorAll(".filter-btn");
const searchBox = document.querySelector("#searchBox");
const count = document.querySelector("#count");

// Filter and display matching menu items
function update() {
    const shown = items.filter(function (item) {
        const matchesCategory =
            activeCategory === "All" || item.category === activeCategory;

        const matchesSearch =
            item.title.toLowerCase().includes(query.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    tourList.innerHTML = shown.map(cardHTML).join("");

    if (shown.length === 0) {
        tourList.innerHTML = "<p>No matching items found.</p>";
    }

    count.textContent = `Showing ${shown.length} of ${items.length} items`;

    // Restore the saved status after filtering
    const buttons = tourList.querySelectorAll(".save-btn");

    for (const button of buttons) {
        const id = Number(button.dataset.id);

        if (savedItems.has(id)) {
            button.classList.add("is-saved");
            button.textContent = "Saved";
            button.setAttribute("aria-pressed", "true");
        }
    }
}

// Handle category button clicks
for (const button of filterButtons) {
    button.addEventListener("click", function () {
        activeCategory = button.dataset.category;

        for (const filterButton of filterButtons) {
            const isActive = filterButton === button;
            filterButton.classList.toggle("is-active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        }

        update();
    });
}

// Update the results when the visitor types
searchBox.addEventListener("input", function () {
    query = searchBox.value.trim();
    update();
});

// Display the initial menu
update();
