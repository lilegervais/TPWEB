
/*
import { fetchCarById } from "./api.js";

function formatPrice(price) {
  if (price == null) return "N/A";
  return new Intl.NumberFormat("fr-FR").format(price) + " €";
}

function formatMileage(mileage) {
  if (mileage == null) return "N/A";
  return new Intl.NumberFormat("fr-FR").format(mileage) + " km";
}

function getImageUrl(car) {
  // Ton API n'a pas d'image, donc on met un placeholder dynamique
  const label = encodeURIComponent(`${car.brand ?? ""} ${car.model ?? ""}`.trim());
  return `https://placehold.co/1200x600?text=${label}`;
}

function createRow(label, value) {
  const tr = document.createElement("tr");

  const th = document.createElement("th");
  th.scope = "row";
  th.textContent = label;

  const td = document.createElement("td");
  td.textContent = value ?? "N/A";

  tr.append(th, td);
  return tr;
}

function displayCarDetails(car) {
  const titleEl = document.querySelector("#carTitle");
  const imgEl = document.querySelector("#carImage");
  const specsEl = document.querySelector("#carSpecs");

  titleEl.textContent = `${car.year ?? "?"} ${car.brand ?? ""} ${car.model ?? ""}`.trim();

  imgEl.src = getImageUrl(car);
  imgEl.alt = `${car.brand ?? "Voiture"} ${car.model ?? ""}`.trim();

  // Nettoyer puis remplir le tableau
  specsEl.innerHTML = "";

  specsEl.appendChild(createRow("Year", car.year));
  specsEl.appendChild(createRow("Make", car.brand));
  specsEl.appendChild(createRow("Model", car.model));
  specsEl.appendChild(createRow("Color", car.color));
  specsEl.appendChild(createRow("Mileage", formatMileage(car.mileage)));
  specsEl.appendChild(createRow("Description", car.description));
  specsEl.appendChild(createRow("Price", formatPrice(car.price)));
}

function showError(message) {
  const container = document.querySelector("article");
  container.innerHTML = `
    <div class="alert alert-danger" role="alert">
      ${message}
    </div>
    <a class="btn btn-light mt-3" href="./index.html">Back Home</a>
  `;
}

async function initCarPage() {
  const params = new URLSearchParams(window.location.search);
  const carId = params.get("id");

  if (!carId) {
    showError("Aucun ID fourni dans l'URL (ex: car.html?id=1).");
    return;
  }

  try {
    const car = await fetchCarById(carId);

    if (!car) {
      showError(`Voiture introuvable pour l'ID ${carId}.`);
      return;
    }

    displayCarDetails(car);
  } catch (err) {
    console.error(err);
    showError("Erreur lors du chargement des détails de la voiture.");
  }
}

initCarPage();*/


import { fetchCarById } from "./api.js";

function placeholderImageUrl(car) {
  // image de secours (comme dans ton index)
  return `https://placehold.co/900x600?text=${encodeURIComponent(
    `${car.brand} ${car.model}`
  )}`;
}

function formatNumber(n) {
  if (n === null || n === undefined || n === "") return "-";
  return Number(n).toLocaleString("fr-FR");
}

function formatPrice(n) {
  if (n === null || n === undefined || n === "") return "-";
  return `${Number(n).toLocaleString("fr-FR")} €`;
}

function createSpecRow(label, value) {
  const tr = document.createElement("tr");

  const th = document.createElement("th");
  th.scope = "row";
  th.textContent = label;

  const td = document.createElement("td");
  td.textContent = value;

  tr.append(th, td);
  return tr;
}

function displayCarDetails(car) {
  const titleEl = document.querySelector("#carTitle");
  const imgEl = document.querySelector("#carImage");
  const specsEl = document.querySelector("#carSpecs");

  // Titre
  titleEl.textContent = `${car.year} ${car.brand} ${car.model}`;

  // Image (si ton API n'a pas imageUrl, on met un placeholder)
  const imageUrl = car.imageUrl || placeholderImageUrl(car);
  imgEl.src = imageUrl;
  imgEl.alt = `${car.brand} ${car.model}`;

  // Tableau des specs
  specsEl.innerHTML = ""; // reset

  specsEl.appendChild(createSpecRow("Year", car.year ?? "-"));
  specsEl.appendChild(createSpecRow("Make", car.brand ?? "-"));
  specsEl.appendChild(createSpecRow("Model", car.model ?? "-"));
  specsEl.appendChild(createSpecRow("Color", car.color ?? "-"));
  specsEl.appendChild(createSpecRow("Mileage", `${formatNumber(car.mileage)} km`));
  specsEl.appendChild(createSpecRow("Description", car.description ?? "-"));
  specsEl.appendChild(createSpecRow("Price", formatPrice(car.price)));
}

function showMessage(msg) {
  const titleEl = document.querySelector("#carTitle");
  const specsEl = document.querySelector("#carSpecs");
  const imgEl = document.querySelector("#carImage");

  titleEl.textContent = msg;
  specsEl.innerHTML = "";
  imgEl.src = "";
}

async function initCarPage() {
  try {
    const params = new URLSearchParams(window.location.search);
    const carId = params.get("id");

    if (!carId) {
      showMessage("Erreur : aucun ID dans l’URL (ex: car.html?id=1)");
      return;
    }

    const car = await fetchCarById(carId);

    if (!car) {
      showMessage("Voiture introuvable (404).");
      return;
    }

    displayCarDetails(car);
  } catch (err) {
    console.error(err);
    showMessage("Erreur lors du chargement de la voiture.");
  }
}

document.addEventListener("DOMContentLoaded", initCarPage);
