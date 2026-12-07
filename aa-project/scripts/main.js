const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#primary-navigation");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");

  const isOpen = navigation.classList.contains("open");

  menuButton.setAttribute("aria-expanded", isOpen);
});

// load cars data
async function getCars() {
  try {
    const response = await fetch("data/cars.json");

    if (!response.ok) {
      throw new Error("Unable to load cars data.");
    }

    const cars = await response.json();

    return cars;
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
}

// test
getCars().then((cars) => {
  console.log(cars);
  console.log(`Total cars:  ${cars.length}`);
});

// display cars(index)
async function displayFeaturedCars() {
    console.log("Starting featured cars...");

    const cars = await getCars();

    const featuredContainer = document.querySelector("#featured-cars-container");

    console.log("Container:", featuredContainer);

    if (!featuredContainer) return;

    const featuredCars = cars
        .filter(car => car.featured)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

    console.log("Selected cars:", featuredCars);

  featuredCars.forEach((car) => {
    const carCard = document.createElement("article");

    carCard.classList.add("featured-card");

    carCard.innerHTML = `
        <img src="${car.image}" alt="${car.name}" loading="lazy">
        <div class="featured-card-content">
            <h3>${car.name}</h3>
            <p>${car.description}</p>
        </div>
        `;

        featuredContainer.appendChild(carCard);
  });
}

if (document.querySelector("#featured-cars-container")) {
    displayFeaturedCars();
}
