
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
  const destination = document.getElementById("destination").value;
    const travelDate = document.getElementById("travelDate").value;
    const travelers = document.getElementById("travelers").value;

    if (!name || !email || !phone || !destination ||
        !travelDate || !travelers) {

        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all required fields.";
        return;
    }
    
    formMessage.style.color = "#174d36";

    formMessage.textContent =
        "Thank you, " + name +
        "! Your trip request for " + destination +
        " has been received. We will contact you soon.";

    bookingForm.reset();
});
