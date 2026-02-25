const form = document.getElementById("myForm");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

form.addEventListener("submit", function(event) {

    // Prevent form from submitting
    event.preventDefault();

    let isValid = true;

    // Clear previous errors
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";

    // Username validation
    if (username.value.trim() === "") {
        usernameError.textContent = "Username is required";
        isValid = false;
    }

    // Email validation
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    }

    // Password validation
    if (password.value.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        isValid = false;
    }

    // If all valid
    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
    }

});