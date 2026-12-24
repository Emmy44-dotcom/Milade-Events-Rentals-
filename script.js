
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

  // Booking button
  const bookingButton = document.querySelector(
    ".contact .btn"
  );

  if (bookingButton) {
    bookingButton.href =
      "https://wa.me/?text=" +
      encodeURIComponent(
        "Hello Milade Events & Rentals! I would like to make a booking."
      );
  }

  // Welcome message in browser console
  console.log(
    "Welcome to Milade Events & Rentals!"
  );

});
