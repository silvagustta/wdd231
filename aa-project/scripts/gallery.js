// DISPLAY GALLERY
function displayGallery(cars) {
    const galleryContainer = document.querySelector("#cars-gallery");

    if (!galleryContainer) return;

    galleryContainer.innerHTML = "";

    cars.forEach((car) => {
        const carCard = document.createElement("article");

        carCard.classList.add("gallery-card");

        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.name}" loading="lazy">

            <div class="gallery-card-content">
                <p>${car.brand}</p>
                <h3>${car.name}</h3>
                <p>${car.description}</p>
            </div>
        `;

        galleryContainer.appendChild(carCard);
    });
}

// LOAD GALLERY
async function loadGallery() {
    const cars = await getCars();

    displayGallery(cars);

    console.log("Gallery loaded:", cars.length);

    // FILTER CARS
    const filterButtons = document.querySelectorAll("[data-category]");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedCategory = button.dataset.category;

            filterButtons.forEach(button => {
                button.classList.remove("active");
            });

            button.classList.add("active");

            const filteredCars = selectedCategory === "all"
                ? cars
                : cars.filter(car => car.category === selectedCategory);

            displayGallery(filteredCars);
        });
    });
}

loadGallery();