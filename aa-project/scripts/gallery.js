async function displayGallery(cars) {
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
}

loadGallery();

// filter
const filterButtons = document.querySelectorAll("[data-category]");

filterButtons.forEach((button) => () => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    const filteredCars =
      selectedCategory === "All"
        ? cars
        : cars.filter((car) => car.category === selectedCategory);
    displayGallery(filteredCars);
  });
});
