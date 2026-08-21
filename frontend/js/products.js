async function loadProducts() {

    try {

        const response = await fetch("/api/products");

        const products = await response.json();

        const container = document.getElementById("products");

        container.innerHTML = "";

        products.forEach(product => {

            container.innerHTML += `
                <div class="product-card">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <h3>${product.name}</h3>

                    <p class="price">
                        ₹${product.price}
                    </p>

                    <p>
                        ${product.description}
                    </p>

                    <br>

                    <button
                        class="btn"
                        onclick="viewProduct(${product.id})">
                        View Details
                    </button>

                </div>
            `;

        });

    } catch (error) {

        document.getElementById("products").innerHTML =
            "<p>Unable to load products.</p>";

        console.error(error);
    }
}

function viewProduct(id) {

    window.location.href =
        `product.html?id=${id}`;
}

loadProducts();