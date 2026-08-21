async function loadProduct() {

    const params = new URLSearchParams(
        window.location.search
    );

    const id = params.get("id");

    if (!id) {
        return;
    }

    try {

        const response =
            await fetch(`/api/products/${id}`);

        const product = await response.json();

        const container =
            document.getElementById("product-details");

        container.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <h2>${product.name}</h2>

            <p>${product.description}</p>

            <h3 class="price">
                ₹${product.price}
            </h3>

            <button
                class="btn"
                onclick='addToCart(${JSON.stringify(product)})'>
                Add to Cart
            </button>

        `;

    } catch (error) {

        console.error(error);

    }
}

function addToCart(product) {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const existing =
        cart.find(item => item.id === product.id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Product added to cart!");

    window.location.href = "cart.html";
}

loadProduct();