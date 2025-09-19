document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#login-form");
    const errorMsg = document.querySelector("#error-msg");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // if (data.success) {
        //     localStorage.setItem("user", JSON.stringify(data.user));
        //     // Redirect to home
        //     window.location.href = "profile.html";
        // } else {
        //     errorMsg.textContent = data.message || "Login failed";
        // }
    });

    // form.addEventListener("submit", async (e) => {
    //     e.preventDefault();

    //     const email = document.querySelector("#floatingEmail").value;
    //     const password = document.querySelector("#floatingPassword").value;

    //     console.log(JSON.stringify({ email, password }));
    //     const response = await fetch("login.php", {
    //         method: "POST",
    //         headers: {
    //             "Content-Type": "application/json"
    //         },
    //         body: JSON.stringify({ email, password })
    //     });

    //     const data = await response.json();

    //     if (data.success) {
    //         localStorage.setItem("user", JSON.stringify(data.user));
    //         // Redirect to home
    //         window.location.href = "profile.html";
    //     } else {
    //         errorMsg.textContent = data.message || "Login failed";
    //     }

    // });
});