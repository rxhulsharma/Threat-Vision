console.log("SIGNUP JS LOADED");

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("signupForm");
    const errorMsg = document.getElementById("errorMsg");

    const togglePassword = document.getElementById("togglePassword");
    const passwordInput = document.getElementById("password");

    // 👁 Toggle Password (safe)
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", () => {
            passwordInput.type =
                passwordInput.type === "password" ? "text" : "password";
        });
    }

    // 📝 Signup Submit
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            errorMsg.textContent = "";

            const username = document.getElementById("username").value;
            const email = document.getElementById("email").value;
            const password = passwordInput.value;

            // ✅ basic validation
            if (!username || !email || !password) {
                errorMsg.textContent = "All fields are required";
                return;
            }

            try {
                const response = await fetch("http://127.0.0.1:5000/api/auth/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username,
                        email,
                        password
                    })
                });

                const data = await response.json();

                if (response.ok) {
                    alert("Account created successfully!");
                    window.location.href = "login.html";
                } else {
                    errorMsg.textContent =
                        data.error || data.message || "Registration failed";
                }

            } catch (error) {
                errorMsg.textContent = "Server not reachable";
            }
        });
    }

});