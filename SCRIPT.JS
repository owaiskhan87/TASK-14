/*
  IMPORTANT:
  This is a frontend-only authentication demo.
  In real-world applications, authentication must be handled on the server.
*/

// Redirect if user already logged in
if (window.location.pathname.includes("index.html")) {
  if (localStorage.getItem("isLoggedIn") === "true") {
    window.location.href = "dashboard.html";
  }
}

// Form Handling
const form = document.getElementById("authForm");
const message = document.getElementById("message");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    // If no user stored → Register
    if (!storedUser) {
      const userData = { email, password };
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("isLoggedIn", "true");
      message.style.color = "green";
      message.textContent = "Registration successful!";
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    } 
    // Login validation
    else {
      if (
        email === storedUser.email &&
        password === storedUser.password
      ) {
        localStorage.setItem("isLoggedIn", "true");
        message.style.color = "green";
        message.textContent = "Login successful!";
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1000);
      } else {
        message.style.color = "red";
        message.textContent = "Invalid credentials!";
      }
    }
  });
}

// Protect dashboard page
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
  }

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
  });
}