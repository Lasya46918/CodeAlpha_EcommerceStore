function loadCart() {

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const container =
        document.getElementById("cart-items");

    const totalContainer =
        document.getElementById("cart-total");

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML =
            "<p>Your cart is empty.</p>";

        totalContainer.innerHTML = "";

        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;

        container.innerHTML += `

            <div class="cart-item">

                <div>

                    <h3>${item.name}</h3>

                    <p>
                        ₹${item.price} × ${item.quantity}
                    </p>

                    <p>
                        Item Total: ₹${itemTotal}
                    </p>

                </div>

                <div>

                    <button
                        class="btn"
                        onclick="increaseQuantity(${index})">
                        +
                    </button>

                    <button
                        class="btn"
                        onclick="decreaseQuantity(${index})">
                        -
                    </button>

                    <button
                        class="btn"
                        onclick="removeItem(${index})">
                        Remove
                    </button>

                </div>

            </div>
        `;
    });

    totalContainer.innerHTML =
        `Total: ₹${total}`;
}

function increaseQuantity(index) {

    let cart =
        JSON.parse(localStorage.getItem("cart"));

    cart[index].quantity++;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();
}

function decreaseQuantity(index) {

    let cart =
        JSON.parse(localStorage.getItem("cart"));

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();
}

function removeItem(index) {

    let cart =
        JSON.parse(localStorage.getItem("cart"));

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();
}

async function checkout() {

    const token =
        localStorage.getItem("token");

    if (!token) {

        alert("Please login before placing an order.");

        window.location.href = "login.html";

        return;
    }

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }

    const total =
        cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );

    try {

        const response = await fetch(
            "/api/orders",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({
                    items: cart,
                    total: total
                })
            }
        );

        const result =
            await response.json();

        if (!response.ok) {

            alert(result.message);

            return;
        }

        alert(
            `Order placed successfully! Order ID: ${result.orderId}`
        );

        localStorage.removeItem("cart");

        window.location.href =
            "orders.html";

    } catch (error) {

        console.error(error);

        alert("Something went wrong.");
    }
}

loadCart();