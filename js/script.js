
// ===================================
// BREM CONSTRUCTION
// WEBSITE CONFIGURATION
// ===================================

const CONFIG = {
  whatsapp: "6283138504293",

  instagram: "https://www.instagram.com/brem.construction/",

  message: "Halo Brem Construction, saya ingin konsultasi gratis mengenai proyek saya."
};


// ===================================
// WHATSAPP BUTTON
// ===================================

const whatsappMessage = encodeURIComponent(CONFIG.message);

const whatsappURL =
  `https://wa.me/${CONFIG.whatsapp}?text=${whatsappMessage}`;

document.querySelectorAll(".wa-link").forEach((button) => {
  button.href = whatsappURL;
  button.target = "_blank";
  button.rel = "noopener";
});


// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  menuToggle.textContent =
    navMenu.classList.contains("active") ? "✕" : "☰";
});


// Close menu after clicking navigation link

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});


// ===================================
// AUTOMATIC COPYRIGHT YEAR
// ===================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ===================================
// CONSOLE INFORMATION
// ===================================

console.log("Brem Construction Website Loaded Successfully");
console.log("Instagram:", CONFIG.instagram);
