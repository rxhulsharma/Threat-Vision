console.log("AUTH JS LOADED");

const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const errorMsg = document.getElementById("errorMsg");

/* ===========================
   Eye Toggle
=========================== */
if (togglePassword) {
    togglePassword.addEventListener("click", () => {
        passwordInput.type =
            passwordInput.type === "password" ? "text" : "password";
    });
}

/* ===========================
   Login Submit
=========================== */
if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        errorMsg.textContent = "";

        // ✅ basic validation
        if (!emailInput.value || !passwordInput.value) {
            errorMsg.textContent = "Please enter email and password";
            return;
        }

        try {
            const response = await fetch("http://127.0.0.1:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: emailInput.value,
                    password: passwordInput.value
                })
            });

            const data = await response.json();

            if (!response.ok) {
                errorMsg.textContent = data.error || "Login failed";
                return;
            }

            // ✅ store safely (handle missing fields)
            localStorage.setItem("username", data.username || emailInput.value);

            if (data.access_token) {
                localStorage.setItem("token", data.access_token);
            }

            if (data.role) {
                localStorage.setItem("role", data.role);
            }

            // ✅ FIXED redirect
            window.location.href = "index.html";

        } catch (err) {
            console.error("FETCH ERROR:", err);
            errorMsg.textContent = "Server not reachable";
        }
    });
}