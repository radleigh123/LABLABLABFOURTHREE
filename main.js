document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#login-form");
    const errorMsg = document.querySelector("#error-msg");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.querySelector("#floatingEmail").value;
        const password = document.querySelector("#floatingPassword").value;

        console.log(JSON.stringify({ email, password }));

        const formData = new FormData();
        formData.append("email", email);
        formData.append("password", password);

        try {
            const response = await fetch("login.php", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                localStorage.setItem("user", JSON.stringify(data.user));

                const userName = document.querySelector("#profile-name");
                const userEmail = document.querySelector("#profile-email");

                userName.textContent = data.user.name;
                userEmail.textContent = data.user.email;

                window.location.href = "profile.html";
            } else {
                errorMsg.textContent = data.message || "Login failed";
            }
        } catch (error) {
            console.error("Error:", error);
            errorMsg.textContent = "An error occurred. Please try again.";
        }

    });
});