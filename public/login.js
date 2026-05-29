document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.querySelector("form");

    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.querySelector('input[name="email"]').value.trim();
        const password = document.querySelector('input[name="password"]').value.trim();

        // Validation
        if (email === "" || password === "") {
            alert("Please fill all fields");
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Login Successful");
                window.location.href = "index.html";
            } else {
                alert(data.message || "Invalid credentials");
            }

        } catch (error) {
            console.error("Error:", error);
            alert("Cannot connect to server");
        }
    });

});