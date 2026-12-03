
const form = document.getElementById("booking-form");

const nameInput = document.getElementById("customer-name");
const phoneInput = document.getElementById("customer-phone");
const serviceInput = document.getElementById("customer-service");
const messageInput = document.getElementById("customer-message");
const statusMessage = document.getElementById("form-status");

// DEMO NUMBER: Replace with the real business WhatsApp number.
const BUSINESS_WHATSAPP = "923001234567";

// Automatically select a service from its service card.
document.querySelectorAll("[data-service]").forEach(link => {

    link.addEventListener("click", function() {
        serviceInput.value = this.dataset.service;
    });

});


// Handle booking form submission.
form.addEventListener("submit", function(event) {

    event.preventDefault();

    statusMessage.textContent = "";

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const service = serviceInput.value;
    const details = messageInput.value.trim();

    if (!name || !phone || !service) {
        statusMessage.textContent =
            "Please complete all required fields.";
        return;
    }

    // Basic phone number validation.
    const phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        statusMessage.textContent =
            "Please enter a valid phone number.";
        return;
    }

    const message = `
Hello! I would like to request a service.

Name: ${name}
Phone: ${phone}
Service: ${service}
Additional Details: ${details || "Not provided"}

Please contact me regarding this request.
`;

    const whatsappURL =
        "https://wa.me/" +
        BUSINESS_WHATSAPP +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});
