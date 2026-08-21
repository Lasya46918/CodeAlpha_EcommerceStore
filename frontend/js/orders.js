async function loadOrders() {

    const token =
        localStorage.getItem("token");

    const container =
        document.getElementById("orders");

    if (!token) {

        container.innerHTML = `
            <p>
                Please
                <a href="login.html">
                    login
                </a>
                to view your orders.
            </p>
        `;

        return;
    }

    try {

        const response =
            await fetch("/api/orders", {

                headers: {
                    "Authorization":
                        `Bearer ${token}`
                }
            });

        const orders =
            await response.json();

        if (!response.ok) {

            container.innerHTML =
                `<p>${orders.message}</p>`;

            return;
        }

        if (orders.length === 0) {

            container.innerHTML =
                "<p>You haven't placed any orders yet.</p>";

            return;
        }

        container.innerHTML = "";

        orders.forEach(order => {

            container.innerHTML += `

                <div class="order-card">

                    <h3>
                        Order #${order.id}
                    </h3>

                    <p>
                        Total:
                        <strong>
                            ₹${order.total}
                        </strong>
                    </p>

                    <p>
                        Date:
                        ${new Date(
                            order.order_date
                        ).toLocaleString()}
                    </p>

                </div>

            `;
        });

    } catch (error) {

        console.error(error);

        container.innerHTML =
            "<p>Unable to load orders.</p>";
    }
}

loadOrders();