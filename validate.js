function validateForm(event) {
    var email = document.getElementById("email").value;
    var confirmEmail = document.getElementById("confirm-email").value;
  
    if (email !== confirmEmail) {
        alert("Email addresses do not match.");
        event.preventDefault(); // Stop form submission
    }
}

// Add event listener to the submit button
document.getElementById(".contact-form").addEventListener("submit", validateForm);