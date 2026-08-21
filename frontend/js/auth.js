const loginForm =
    document.getElementById("loginForm");

const registerForm =
    document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value;

            const email =
                document.getElementById("email").value;

            const password =
                document.getElementById("password").value;

            try {

                const response =
                    await fetch("/api/register", {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            name,
                            email,
                            password
                        })
                    });

                const result =
                    await response.json();

                document.getElementById("message")
                    .textContent =
                    result.message;

                if (response.ok) {

                    setTimeout(() => {

                        window.location.href =
                            "login.html";

                    }, 1000);
                }

            } catch (error) {

                console.error(error);

            }
        }
    );
}

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            const email =
                document.getElementById("email").value;

            const password =
                document.getElementById("password").value;

            try {

                const response =
                    await fetch("/api/login", {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            email,
                            password
                        })
                    });

                const result =
                    await response.json();

                document.getElementById("message")
                    .textContent =
                    result.message;

                if (response.ok) {

                    localStorage.setItem(
                        "token",
                        result.token
                    );

                    localStorage.setItem(
                        "user",
                        JSON.stringify(result.user)
                    );

                    setTimeout(() => {

                        window.location.href =
                            "index.html";

                    }, 1000);
                }

            } catch (error) {

                console.error(error);

            }
        }
    );
}