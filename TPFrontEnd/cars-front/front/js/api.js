import { API_CONFIG } from "./config.js";

export async function fetchAllCars() {
  const response = await fetch(`${API_CONFIG.baseURL}/api/cars`, {
    headers: { "x-api-key": API_CONFIG.apiKey },
  });

  if (!response.ok) throw new Error(`Erreur HTTP : ${response.status}`);

  const json = await response.json();
  return json.data;
}

/*
export async function fetchCarById(id) {
  const response = await fetch(`${API_CONFIG.baseURL}/api/cars/${id}`, {
    headers: { "x-api-key": API_CONFIG.apiKey },
  });

  if (response.status === 404) {
    return null; // voiture non trouvée
  }

  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const json = await response.json();
  return json.data;
}*/
export async function fetchCarById(id) {
  const response = await fetch(`${API_CONFIG.baseURL}/api/cars/${id}`, {
    headers: { "x-api-key": API_CONFIG.apiKey },
  });

  if (!response.ok) {
    if (response.status === 404) return null; // voiture pas trouvée
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const json = await response.json();
  return json.data;
}
