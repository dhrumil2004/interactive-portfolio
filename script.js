// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "Switch To Light Mode";
  } else {
    themeToggle.textContent = "Switch To Dark Mode";
  }

  // Save theme preference
  const currentTheme = document.body.classList.contains("dark")
    ? "dark"
    : "light";
  localStorage.setItem("theme", currentTheme);
});

// Load theme on reload
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "Switch To Light Mode";
}

// Event Delegation
const projectSection = document.querySelector(".projects");
projectSection.addEventListener("click", (event) => {
  if (event.target.classList.contains("project-card")) {
    console.log(event.target.dataset.name);

    alert(`You clicked on project: ${event.target.dataset.name}`);
  }
});

// Contact Form Data Save in Local Storage
const contactForm = document.getElementById("contactForm");
const lastSubmission = document.getElementById("lastSubmission");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  // Save to local storage
  localStorage.setItem("contactFormData", JSON.stringify(data));
  lastSubmission.textContent = `Last Submission - Name: ${data.name} | Email: ${data.email} | Message: ${data.message}`;

  // Clearing form
  contactForm.reset();
  alert("Form submitted and data saved.");
});

// Loading last submission on page load
const savedData = JSON.parse(localStorage.getItem("contactFormData"));
if (savedData) {
  lastSubmission.textContent = `Last Submission - Name: ${savedData.name} | Email: ${savedData.email} | Message: ${savedData.message}`;
}
