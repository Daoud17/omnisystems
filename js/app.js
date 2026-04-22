const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });
}

const form = document.querySelector(".contact-form");
const message = document.getElementById("form-message");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = form.querySelectorAll("input[required], textarea[required]");
    let isValid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
      }
    });

    if (isValid) {
      message.style.display = "block";
      message.style.color = "green";
      message.textContent = "Message submitted successfully!";

      form.reset();
    } else {
      message.style.display = "block";
      message.style.color = "red";
      message.textContent = "Please fill in all required fields.";
    }
  });
}