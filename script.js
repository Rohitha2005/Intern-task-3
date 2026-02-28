
console.log("Portfolio Loaded");

function showError(input, message) {
  const small = input.nextElementSibling;
  small.innerText = message;
  small.style.color = "red";
}

function showSuccess(input) {
  const small = input.nextElementSibling;
  small.innerText = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  validateForm();
});

function validateForm() {
  let isValid = true;

  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    isValid = false;
  } else {
    showSuccess(nameInput);
  }

  if (!isValidEmail(emailInput.value)) {
    showError(emailInput, "Enter valid email");
    isValid = false;
  } else {
    showSuccess(emailInput);
  }

  if (messageInput.value.length < 10) {
    showError(messageInput, "Message must be at least 10 characters");
    isValid = false;
  } else {
    showSuccess(messageInput);
  }

  if (isValid) {
    alert("Message sent successfully!");
    form.reset();
  }
}

const darkBtn = document.getElementById("darkModeBtn");
darkBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode",
    document.body.classList.contains("dark-mode"));
});

window.onload = function () {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
  }
};

const cards = document.querySelectorAll(".project-card");
cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.05)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});

const typingText = document.getElementById("typing");
const text = "Rohitha R | AI & ML Developer";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    typingText.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 80);
  }
}

typeEffect();
