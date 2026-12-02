// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().
const contactForm = document.querySelector("#contactForm");
const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");
const confirmBox = document.querySelector("#confirmBox");

const fields = [firstName, email, message, consent];

// Display an error message for an invalid field
function showError(field, text) {
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
    document.querySelector(`#${field.id}Feedback`).textContent = text;
}

// Remove the error message from a field
function clearError(field) {
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
    document.querySelector(`#${field.id}Feedback`).textContent = "";
}

// Check the form when the visitor clicks Send
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    confirmBox.classList.add("d-none");

    for (const field of fields) {
        clearError(field);
    }

    if (firstName.value.trim() === "") {
        showError(firstName, "Please enter your first name.");
    }

    if (email.value.trim() === "" || !email.validity.valid) {
        showError(email, "Please enter a valid email address.");
    }

    if (message.value.trim().length < 10) {
        showError(message, "Please enter at least 10 characters.");
    }

    if (!consent.checked) {
        showError(consent, "Please agree to be contacted.");
    }

    const firstInvalid = contactForm.querySelector(".is-invalid");

    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }

    confirmBox.textContent =
        `Thanks, ${firstName.value.trim()}! Your form was completed successfully.`;

    confirmBox.classList.remove("d-none");
    contactForm.reset();
});

// Clear errors when the visitor edits a field
for (const field of fields) {
    field.addEventListener("input", function () {
        clearError(field);
        confirmBox.classList.add("d-none");
    });
}