// Dark Mode Toggle
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleBtn.textContent = document.body.classList.contains('dark') 
    ? " Light Mode" 
    : "Dark Mode";
});

// Form Validation
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("Thanks for reaching out! I’ll get back to you soon.");
});
