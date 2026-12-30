
const form = document.getElementById("registrationForm");

const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const gender = document.getElementById("gender").value;

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password.length < 6) {

        message.style.color = "red";
        message.textContent = "Password must be at least 6 characters.";

        return;
    }

    if (password !== confirmPassword) {

        message.style.color = "red";
        message.textContent = "Passwords do not match!";

        return;
    }

    message.style.color = "green";

    message.textContent = "Registration Successful! Welcome " + fullname;

    form.reset();

});
