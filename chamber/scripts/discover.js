import places from "../data/discover.mjs";

const discoverGrid = document.querySelector("#discover-grid");

function displayPlaces(places) {
    places.forEach((place) => {
        const card = document.createElement("article");
        const image = document.createElement("img");
        const title = document.createElement("h2");
        const address = document.createElement("address");
        const description = document.createElement("p");

        card.classList.add("discover-card");

        image.src = place.image;
        image.alt = place.alt;
        image.loading = "lazy";

        title.textContent = place.name;
        address.textContent = place.address;
        description.textContent = place.description;

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(address);
        card.appendChild(description);

        discoverGrid.appendChild(card);
    });
}

displayPlaces(places);

const visitMessage = document.querySelector("#visit-message");

const currentVisit = Date.now();
const lastVisit = Number(localStorage.getItem("lastVisit"));

if (lastVisit === 0) {
    visitMessage.textContent =
        "Welcome! Let us know if you have any questions.";
} else {
    const difference = currentVisit - lastVisit;
    const daysBetweenVisits = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    if (daysBetweenVisits < 1) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        const dayText = daysBetweenVisits === 1 ? "day" : "days";

        visitMessage.textContent = 
            `You last visited ${daysBetweenVisits} ${dayText} ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);