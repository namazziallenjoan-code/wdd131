const cars = [
    {
        name: "Toyota Premio",
        year: "2015",
        fuel: "Petrol",
        price: "UGX 35,000,000 - 50,000,000",
        consumption: "Varies by engine and driving conditions",
        advantages: "Comfortable ride, spacious interior, and widely available parts.",
        disadvantages: "Fuel costs can be higher than smaller economy vehicles.",
        description: "A popular sedan suitable for everyday travel.",
        image: "images/toyota premio.PNG"
    },
    {
        name: "Honda Fit",
        year: "2016",
        fuel: "Petrol or Hybrid",
        price: "UGX 25,000,000 - 40,000,000",
        consumption: "Varies by engine, hybrid system, and driving conditions",
        advantages: "Compact design, practical interior, and good city usability.",
        disadvantages: "Smaller luggage space compared with larger vehicles.",
        description: "A compact vehicle with practical interior space.",
        image: "images/honda fit.PNG"
    },
    {
        name: "Subaru Forester",
        year: "2017",
        fuel: "Petrol",
        price: "UGX 45,000,000 - 65,000,000",
        consumption: "Varies by engine and driving conditions",
        advantages: "Spacious cabin, ground clearance, and available all-wheel drive.",
        disadvantages: "Maintenance and fuel costs may be higher.",
        description: "An SUV suitable for family travel and different road conditions.",
        image: "images/subaru forester.PNG"
    }
];

// Select homepage and car page elements
const featuredCars = document.querySelector("#featured-cars");
const searchResults = document.querySelector("#search-results");
const searchForm = document.querySelector("#car-search-form");

// Display car cards
function displayCars(carList, container) {
    if (!container) return;

    if (carList.length === 0) {
        container.innerHTML = `
            <p>No vehicles found. Try another search.</p>
        `;
        return;
    }

    container.innerHTML = carList.map(car => `
        <article class="car-card">
            <img
                src="${car.image}"
                alt="${car.name} vehicle"
                loading="lazy"
                width="400"
                height="250"
            >

            <div class="car-card-content">
                <h3>${car.name}</h3>
                <p><strong>Year:</strong> ${car.year}</p>
                <p><strong>Fuel:</strong> ${car.fuel}</p>
                <p><strong>Estimated price:</strong> ${car.price}</p>
                <p>${car.description}</p>
                <details>
                    <summary>View vehicle details</summary>
                    <p><strong>Fuel consumption:</strong> ${car.consumption}</p>
                    <p><strong>Advantages:</strong> ${car.advantages}</p>
                    <p><strong>Disadvantages:</strong> ${car.disadvantages}</p>
                </details>
            </div>
        </article>
    `).join("");
}

// Display the current year
function displayYear() {
    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Search for vehicles
function searchCars(event) {
    event.preventDefault();

    const searchInput = document.querySelector("#car-search");
    const searchTerm = searchInput.value.trim().toLowerCase();

    if (searchTerm === "") {
        displayCars(cars, searchResults);
        return;
    }

    const filteredCars = cars.filter(car =>
        car.name.toLowerCase().includes(searchTerm)
    );

    displayCars(filteredCars, searchResults);
}

// Listen for the search form submission
if (searchForm) {
    searchForm.addEventListener("submit", searchCars);
}

// Display vehicles on the appropriate pages
if (featuredCars) {
    displayCars(cars.slice(0, 3), featuredCars);
}

if (searchResults) {
    displayCars(cars, searchResults);
}

displayYear();
/* Customer reviews and localStorage */

const reviewForm = document.querySelector("#review-form");
const reviewList = document.querySelector("#review-list");
const formMessage = document.querySelector("#form-message");

// Load previously saved reviews
let savedReviews = JSON.parse(
    localStorage.getItem("ugandaRideReviews")
) || [];

// Prevent user-entered text from being interpreted as HTML
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

// Display saved reviews
function displayReviews() {
    if (!reviewList) return;

    if (savedReviews.length === 0) {
        reviewList.innerHTML = `
            <p>No reviews have been submitted yet.
            Be the first to share your experience!</p>
        `;
        return;
    }

    reviewList.innerHTML = savedReviews.map(review => `
        <article class="review-card">
            <h3>${escapeHTML(review.car)}</h3>

            <p class="review-rating">
                ${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}
            </p>

            <p><strong>Reviewer:</strong> ${escapeHTML(review.name)}</p>

            <p>${escapeHTML(review.message)}</p>

            <p class="review-date">
                Submitted: ${escapeHTML(review.date)}
            </p>
        </article>
    `).join("");
}

// Handle review form submission
function submitReview(event) {
    event.preventDefault();

    const name = document.querySelector("#reviewer-name").value.trim();
    const email = document.querySelector("#reviewer-email").value.trim();
    const car = document.querySelector("#review-car").value;
    const rating = Number(document.querySelector("#car-rating").value);
    const message = document.querySelector("#review-message").value.trim();

    if (
        name.length < 2 ||
        !email ||
        !car ||
        rating < 1 ||
        rating > 5 ||
        message.length < 10
    ) {
        formMessage.textContent =
            "Please complete all fields correctly.";
        return;
    }

    // Create a review object
    const newReview = {
        name: name,
        car: car,
        rating: rating,
        message: message,
        date: new Date().toLocaleDateString()
    };

    // Add the new review to the array
    savedReviews.push(newReview);

    // Save reviews in localStorage
    localStorage.setItem(
        "ugandaRideReviews",
        JSON.stringify(savedReviews)
    );

    // Update the page
    displayReviews();

    formMessage.textContent =
        "Thank you! Your review has been saved successfully.";

    reviewForm.reset();
}

// Listen for review form submission
if (reviewForm) {
    reviewForm.addEventListener("submit", submitReview);
}

// Display saved reviews when the page opens
if (reviewList) {
    displayReviews();
}