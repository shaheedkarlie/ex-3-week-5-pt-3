document.addEventListener("DOMContentLoaded", function() {
    /* --------------------------
       LOGIN PAGE FUNCTIONALITY
    -------------------------- */
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const username = document.getElementById("uname").value.trim();
            const password = document.getElementById("pwd").value.trim();
            const modal = document.querySelector(".modal");
            if (username === "admin" && password === "1234") {
                // Correct login, redirect to home page
                window.location.href = "index.html";
            } else {
                // Show modal for incorrect login
                if (modal) modal.style.display = "block";
            }
        });
    }
    /* --------------------------
       MODAL HANDLER
    -------------------------- */
    window.dismissModal = function() {
        const modal = document.querySelector(".modal");
        if (modal) modal.style.display = "none";
    }
    /* --------------------------
       SIDEBAR NAVIGATION TOGGLE
    -------------------------- */
    window.toggleNav = function() {
        const sidebar = document.querySelector(".nav-sidebar");
        if (sidebar) {
            sidebar.classList.toggle("active");
            document.body.classList.toggle("sidebar-open");
        }
    }
    /* --------------------------
       CLOSE SIDEBAR WHEN CLICKING OUTSIDE
    -------------------------- */
    document.addEventListener("click", function(e) {
        const sidebar = document.querySelector(".nav-sidebar");
        const toggleBtn = document.querySelector(".btn-toggle-nav");
        if (sidebar && sidebar.classList.contains("active")) {
            if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
                sidebar.classList.remove("active");
                document.body.classList.remove("sidebar-open");
            }
        }
    });
});