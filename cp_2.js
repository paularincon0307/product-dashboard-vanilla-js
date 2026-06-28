const apiUrl = "https://www.course-api.com/javascript-store-products";

// Step 3: Fetch products using .then()
function fetchProductsThen() {
  fetch(apiUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch products using .then()");
      }

      return response.json();
    })
    .then((products) => {
      products.forEach((product) => {
        console.log("Product name:", product.fields.name);
      });
    })
    .catch((error) => {
      console.log("Fetch error:", error.message);
    });
}

// Step 4: Fetch products using async/await
async function fetchProductsAsync() {
  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Failed to fetch products using async/await");
    }

    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
}

// Step 5: Display first 5 products on the page
function displayProducts(products) {
  const productContainer = document.querySelector("#product-container");

  productContainer.innerHTML = "";

  const firstFiveProducts = products.slice(0, 5);

  firstFiveProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    const productName = document.createElement("h2");
    productName.textContent = product.fields.name;

    const productImage = document.createElement("img");
    productImage.src = product.fields.image[0].url;
    productImage.alt = product.fields.name;

    const productPrice = document.createElement("p");
    productPrice.textContent = `$${(product.fields.price / 100).toFixed(2)}`;

    productCard.appendChild(productImage);
    productCard.appendChild(productName);
    productCard.appendChild(productPrice);

    productContainer.appendChild(productCard);
  });
}

// Step 6: Reusable error handler
function handleError(error) {
  console.log(`An error occurred: ${error.message}`);

  const productContainer = document.querySelector("#product-container");
  productContainer.innerHTML = `<p class="error-message">An error occurred: ${error.message}</p>`;
}

// Step 7: Call both functions
fetchProductsThen();
fetchProductsAsync();