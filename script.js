
document.addEventListener("DOMContentLoaded", function () {

  // Opening Animation
  const intro = document.getElementById("intro");

  if (intro) {
    setTimeout(function () {
      intro.style.display = "none";
    }, 3500);
  }

  // Smooth Navigation
  document.querySelectorAll("nav a").forEach(function (link) {
    link.addEventListener("click", function (event) {
      const href = link.getAttribute("href");

      if (href && href.startsWith("#")) {
        const target = document.querySelector(href);

        if (target) {
          event.preventDefault();
          target.scrollIntoView({
            behavior: "smooth"
          });
        }
      }
    });
  });

  // WhatsApp Booking
  const phoneNumber = "2348035021947";

  const message =
    "Hello Milade Events & Rentals! 👋\n\n" +
    "I would like to make a booking.\n\n" +
    "Please provide me with your available services, packages and prices.\n\n" +
    "Thank you!";

  const whatsappLink =
    "https://api.whatsapp.com/send?phone=" +
    phoneNumber +
    "&text=" +
    encodeURIComponent(message);

  // Connect all booking buttons
  document.querySelectorAll(
    ".contact .btn, .service-card .btn"
  ).forEach(function (button) {

    button.addEventListener("click", function (event) {
      event.preventDefault();

      window.location.href = whatsappLink;
    });

  });

});
// Register Milade PWA Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("/sw.js")
      .then(function () {
        console.log("Milade app is ready!");
      })
      .catch(function (error) {
        console.log("Service worker registration failed:", error);
      });
  });
}
