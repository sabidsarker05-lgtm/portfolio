// Select the required HTML elements.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Handle the form submission.
contactForm.addEventListener("submit", async function (event) {
  // Prevent the webpage from reloading.
  event.preventDefault();

  formStatus.style.color = "#2e7d5b";
  formStatus.innerText = "Sending your message...";

  // Collect the information entered in the form.
  const formData = new FormData(contactForm);

  try {
    // Send the form information to FormSubmit.
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    // Display a confirmation message after successful submission.
    if (response.ok) {
      formStatus.innerText = "Thank you! Your message has been sent.";
      // Clear the form fields.
      contactForm.reset();
    } else {
      formStatus.style.color = "#c0392b";
      formStatus.innerText = "Something went wrong. Please try again.";
    }
  } catch (error) {
    formStatus.style.color = "#c0392b";
    formStatus.innerText = "Network error. Please try again later.";
  }
});

// Simple active-link highlight while scrolling (nice-to-have UX touch)
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 90;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.style.color = "";
    link.style.borderBottomColor = "transparent";
    if (link.getAttribute("href") === `#${current}`) {
      link.style.color = "#2e7d5b";
      link.style.borderBottomColor = "#2e7d5b";
    }
  });
});
