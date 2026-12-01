// Mobile menu open and close
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

// Close menu after clicking any navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
  item.addEventListener("click", function () {
    navLinks.classList.remove("show");
  });
});

// Show current year automatically in the footer
document.getElementById("year").textContent = new Date().getFullYear();
