
const BUSINESS = {
  // Apna real WhatsApp number add karo
  // Example format: 919876543210
  whatsapp: "91XXXXXXXXXX"
};


// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// WHATSAPP FUNCTION

function openWhatsApp(message) {
  const number = BUSINESS.whatsapp.replace(/\D/g, "");

  if (!number || number === "91XXXXXXXXXX") {
    alert("Please add your official WhatsApp number in script.js");
    return;
  }

  const url =
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}


// PRODUCT ENQUIRY

function enquireProduct(productName) {
  const message =
    `Hello BATVERSE! I am interested in ${productName}. Please share product details, available options and pricing.`;

  openWhatsApp(message);
}


// CONTACT BUTTON

document.getElementById("contactWhatsapp").addEventListener("click", event => {
  event.preventDefault();

  openWhatsApp(
    "Hello BATVERSE! I want to know more about your cricket products."
  );
});


// FLOATING WHATSAPP

document.getElementById("floatingWhatsapp").addEventListener("click", event => {
  event.preventDefault();

  openWhatsApp(
    "Hello BATVERSE! I would like to enquire about your products."
  );
});


// FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();
