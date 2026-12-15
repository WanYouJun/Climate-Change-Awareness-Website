const form = document.getElementById("feedbackForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {

    // Prevent the browser from submitting or reloading the page.
    event.preventDefault();

    const email = document.getElementById("email");
    const name = document.getElementById("name");
    const helpfulFeedback = document.getElementById("textAreaHelpful");
    const otherComments = document.getElementById("textAreaComments");

    // Required text fields should not accept spaces only.
    if (name.value.trim() === "" ||
        helpfulFeedback.value.trim() === "" ||
        otherComments.value.trim() === "") {

        alert("Please fill in all required fields.");
        return;
    }

    // Check whether at least one checkbox is selected in each group.
    const findUsChecked = document.querySelectorAll('input[name="findUs"]:checked').length > 0;
    const moreChecked = document.querySelectorAll('input[name="more"]:checked').length > 0;

    if (!findUsChecked) {
        alert("Please select at least one option for 'How did you find us?'.");
        return;
    }

    if (!moreChecked) {
        alert("Please select at least one option for 'What would you like to see more of?'.");
        return;
    }

    // Check the email field separately so users receive a relevant message.
    if (email.value.trim() === "") {
        alert("Please enter your email address.");
        email.focus();
        return;
    }

    if (email.validity.typeMismatch) {
        alert("Please enter a valid email address (e.g. name@example.com).");
        email.focus();
        return;
    }

    // Check other HTML form validation rules.
    if (!form.checkValidity()) {
        alert("Please check that all fields are filled in correctly.");
        return;
    }

    // Display the success message. This demo form does not store or send responses.
    successMessage.classList.remove("d-none");

    // Reset the form after successful validation.
    form.reset();

    // Reset the word counters.
    document.getElementById("count1").innerText = 0;
    document.getElementById("count2").innerText = 0;

    // Bring the success message into view.
    successMessage.scrollIntoView({ behavior: "smooth", block: "center" });

});

// Hide the previous success message when the user starts a new response.
form.addEventListener("input", function () {
    successMessage.classList.add("d-none");
});

form.addEventListener("change", function () {
    successMessage.classList.add("d-none");
});