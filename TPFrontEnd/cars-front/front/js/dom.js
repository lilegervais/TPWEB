function getFallbackImage(car) {
  // Comme ton API n’a PAS imageUrl, on met une image locale par défaut
  return "./imgs/default-car.jpg";
}

export function createCarCard(car) {
  const article = document.createElement("article");
  article.className = "card shadow-sm";

  const linkImg = document.createElement("a");
  linkImg.href = `car.html?id=${car.id}`;

  const img = document.createElement("img");
  img.className = "card-img-top object-fit-fill";
  img.src = car.imageUrl || getFallbackImage(car);
  img.alt = `${car.year} ${car.brand} ${car.model}`;

  linkImg.appendChild(img);

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h5");
  title.className = "card-title";
  title.textContent = `${car.year} ${car.brand} ${car.model}`;

  const desc = document.createElement("p");
  desc.className = "card-text";
  desc.textContent = car.description || "Aucune description";

  const btn = document.createElement("a");
  btn.className = "btn btn-primary";
  btn.href = `car.html?id=${car.id}`;
  btn.textContent = "See more";

  body.append(title, desc, btn);
  article.append(linkImg, body);

  return article;
}

export function displayCars(cars) {
  const container = document.querySelector(".card-cont");
  container.innerHTML = ""; // on vide avant d’ajouter

  if (!cars || cars.length === 0) {
    const p = document.createElement("p");
    p.textContent = "Aucune voiture disponible";
    container.appendChild(p);
    return;
  }

  const fragment = document.createDocumentFragment();
  cars.forEach((car) => fragment.appendChild(createCarCard(car)));
  container.appendChild(fragment);
}
