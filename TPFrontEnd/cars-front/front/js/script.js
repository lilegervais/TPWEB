import { fetchAllCars } from "./api.js";

// Sélection du conteneur
const cardsContainer = document.querySelector(".card-cont");

// Créer une carte HTML à partir d'une voiture
function createCarCard(car) {
  const imageUrl = `https://placehold.co/600x400?text=${encodeURIComponent(
    car.brand + " " + car.model
  )}`;

  return `
    <article class="card shadow-sm">
      <a href="car.html?id=${car.id}">
        <img
          src="${imageUrl}"
          class="card-img-top object-fit-fill"
          alt="${car.brand} ${car.model}"
        />
      </a>
      <div class="card-body">
        <h5 class="card-title">${car.year} ${car.brand} ${car.model}</h5>
        <p class="card-text">${car.description || "Aucune description"}</p>
        <a href="car.html?id=${car.id}" class="btn btn-primary">See more</a>
      </div>
    </article>
  `;
}

async function displayCars() {
  try {
    const cars = await fetchAllCars();

    cardsContainer.innerHTML = ""; // reset

    cars.forEach((car) => {
      cardsContainer.innerHTML += createCarCard(car);
    });
  } catch (error) {
    console.error("Erreur fetchAllCars:", error);
    cardsContainer.innerHTML = `<p class="text-danger">Erreur lors du chargement des voitures</p>`;
  }
}

displayCars();
