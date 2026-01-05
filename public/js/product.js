const API_BASE_URL = "http://localhost:5000";

const productDetailsContainer = document.getElementById("product-details");
const relatedProductsContainer = document.getElementById("related-products");

// Read product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

if (!productId) {
  showError("No product ID provided");
} else {
  fetchProductDetails(productId);
}

async function fetchProductDetails(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/products/details/${id}`);
    const product = await response.json();

    if (!response.ok) {
      showError(product.Error?.Message || "Failed to load product");
      return;
    }

    renderProductDetails(product);
    fetchRelatedProducts(product.brand, product._id);
  } catch (error) {
    showError("Failed to connect to server");
  }
}

function renderProductDetails(product) {
  productDetailsContainer.innerHTML = `
    <div class="row">
      <div class="col-md-6">
        <img
          src="${product.imageUrl}"
          class="img-fluid rounded"
          alt="${product.name}"
        />
      </div>
      <div class="col-md-6">
        <h2>${product.name}</h2>
        <p><strong>Brand:</strong> ${product.brand}</p>
        <p><strong>Type:</strong> ${product.type}</p>
        <p><strong>Price:</strong> $${product.price}</p>
        <p>${product.description || ""}</p>
      </div>
    </div>
  `;
}

async function fetchRelatedProducts(brand, currentProductId) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/products?page=1&brand=${brand}`
    );
    const data = await response.json();

    if (!response.ok) return;

    const related = data.products.filter(
      p => p._id !== currentProductId
    );

    renderRelatedProducts(related);
  } catch (error) {
    // silently fail
  }
}

function renderRelatedProducts(products) {
  relatedProductsContainer.innerHTML = "";

  products.forEach(product => {
    const col = document.createElement("div");
    col.className = "col-md-3";

    col.innerHTML = `
      <div class="card h-100">
        <img src="${product.imageUrl}" class="card-img-top" alt="${product.name}">
        <div class="card-body">
          <h6 class="card-title">${product.name}</h6>
          <a href="product.html?id=${product._id}" class="btn btn-sm btn-outline-primary">
            View
          </a>
        </div>
      </div>
    `;

    relatedProductsContainer.appendChild(col);
  });
}

function showError(message) {
  productDetailsContainer.innerHTML = `
    <div class="alert alert-danger text-center">
      ${message}
    </div>
  `;
}
