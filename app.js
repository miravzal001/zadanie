const productsContainer = document.getElementById('products');


async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) throw new Error('Maʼlumot olishda xatolik yuz berdi');
    const products = await response.json();
    
    displayProducts(products);
  } catch (error) {
   console.log(" productsContainer.innerHTML +=  < p >Xatolik: ${error.message}</p>;");
   
  }
}

function displayProducts(products) {
  productsContainer.innerHTML = ''; 
  
  products.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');
    
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="product-image" />
      <div class="product-title">${product.title}</div>
      <div class="product-price">$${product.price}</div>
      <div class="product-description">${product.description}</div>
    `;

  displayUsers(filtered);
});
    productsContainer.appendChild(card);
  };


fetchProducts();