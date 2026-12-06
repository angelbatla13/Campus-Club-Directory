// The club cards are written in index.html.
// This file adds search, filtering, details buttons, and form validation.

const clubList = document.getElementById("clubList");
const clubCards = document.getElementsByClassName("club-card");
const searchInput = document.getElementById("clubSearch");
const categoryFilter = document.getElementById("categoryFilter");
const selectedClub = document.getElementById("selectedClub");
const joinForm = document.getElementById("joinForm");
const formMessage = document.getElementById("formMessage");

// Add each HTML club card name as an option in the form dropdown.
for (let i = 0; i < clubCards.length; i++) {
    const clubName = clubCards[i].getElementsByTagName("h3")[0].textContent;
    const option = document.createElement("option");

    option.value = clubName;
    option.textContent = clubName;
    selectedClub.appendChild(option);
}

// Search text and category filter work together.
function filterClubs() {
    const searchText = searchInput.value.toLowerCase().trim();
    const chosenCategory = categoryFilter.value;

    for (let i = 0; i < clubCards.length; i++) {
        const cardText = clubCards[i].textContent.toLowerCase();
        const cardCategory = clubCards[i].getAttribute("data-category");
        const matchesSearch = cardText.indexOf(searchText) !== -1;
        const matchesCategory =
            chosenCategory === "all" || cardCategory === chosenCategory;

        if (matchesSearch && matchesCategory) {
            clubCards[i].hidden = false;
        } else {
            clubCards[i].hidden = true;
        }
    }
}

searchInput.addEventListener("input", filterClubs);
categoryFilter.addEventListener("change", filterClubs);

// Show or hide club details when a button is clicked.
clubList.addEventListener("click", function(event) {
    if (event.target.classList.contains("details-button")) {
        const button = event.target;
        const details = button.nextElementSibling;

        details.classList.toggle("show");

        const isOpen = details.classList.contains("show");
        button.textContent = isOpen ? "Hide Details" : "View Details";
        button.setAttribute("aria-expanded", isOpen);
    }
});

// Check the form and show a demonstration message.
joinForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const studentEmail = document.getElementById("studentEmail").value.trim();
    const clubName = selectedClub.value;

    if (studentName.length < 2) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid name.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail)) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    if (clubName === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please select a club.";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent =
        "Thank you, " + studentName +
        "! Your interest in " + clubName +
        " has been recorded for this demonstration.";

    joinForm.reset();
});