document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    let emailError = document.getElementById("emailError");
    let passwordError = document.getElementById("passwordError");
    let confirmError = document.getElementById("confirmError");
    let resultMsg = document.getElementById("resultMsg");

    emailError.textContent = "";
    passwordError.textContent = "";
    confirmError.textContent = "";
    resultMsg.textContent = "";

    let valid = true;

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
    }

    // Password validation (length minimum 6)
    if (password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        valid = false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        confirmError.textContent = "Passwords do not match.";
        valid = false;
    }

    // If valid → show success message
    if (valid) {
        resultMsg.textContent = "Signup successful!";
        resultMsg.style.color = "green";

        // Clear form
        document.getElementById("signupForm").reset();
    }
});
