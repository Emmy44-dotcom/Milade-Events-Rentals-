
// Wait for the page to load
document.addEventListener("DOMContentLoaded", () => {

  // Opening animation
  const intro = document.getElementById("intro");

  setTimeout(() => {
    if (intro) {
      intro.style.display = "none";
    }
  }, 3500);

 
  // Navigation smooth scrolling
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(
        this.getAttribute("href")
      );

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

   // WhatsApp Booking
  const bookingButtons = document.querySelectorAll(
    '.contact .btn, .service-card .btn'
  );

  const phoneNumber = "2348035021947";

  bookingButtons.forEach(button => {
    button.href =
      "https://wa.me/" + phoneNumber +
      "?text=" +
      encodeURIComponent(
        "Hello Milade Events & Rentals! 👋\n\n" +
        "I would like to make a booking.\n\n" +
        "Please provide me with your available services, " +
        "packages and prices.\n\nThank you!"
      );

    button.target = "_blank";
  });
