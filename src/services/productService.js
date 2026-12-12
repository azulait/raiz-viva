const API_URL = 'http://localhost:8080/api/producto';

export async function getProducts() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Error al cargar las plantas');
  }
  return response.json();
}

export async function getProductById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error('No se encontró la planta');
  }
  return response.json();
}