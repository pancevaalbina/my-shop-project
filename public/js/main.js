async function loadProducts() {
  const response = await fetch('/api/products');
  const products = await response.json();
  
  const grid = document.getElementById('product-grid');
  grid.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}" class="product-card__image">
      <h3 class="product-card__title">${product.name}</h3>
      <p class="product-card__description">${product.description}</p>
      <p class="product-card__price">${product.price} ₽</p>
      <button class="product-card__button">Купить</button>
    </div>
  `).join('');
}

loadProducts();