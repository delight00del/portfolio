const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".content");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
const form = document.querySelector(".contact-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = new FormData(form);

  const response = await fetch(form.action, {
    method: "POST",
    body: data,
    headers: {
      Accept: "application/json"
    }
  });

  if (response.ok) {
    alert("Message sent successfully!");
    form.reset();
  } else {
    alert("Oops! Something went wrong.");
  }
});