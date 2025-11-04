const API_URL = 'http://localhost:3001';

export async function getCategories() {
  const res = await fetch(`${API_URL}/categories`);
  if (!res.ok) throw new Error('Failed to load categories');
  const data = await res.json();
  // Ép id về number để so khớp an toàn
  return data.map(c => ({ ...c, id: Number(c.id) }));
}

export async function getProducts() {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error('Failed to load products');
  return res.json();
}

export async function createProduct(body) {
  const res = await fetch(`${API_URL}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Failed to create product');
  return res.json();
}
