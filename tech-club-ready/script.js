// Menu mobile
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Filtrage des projets
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");
const filterMessage = document.querySelector("#filterMessage");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    let visibleCount = 0;
    projectCards.forEach(card => {
      const shouldShow = selectedFilter === "all" || card.dataset.category === selectedFilter;
      card.hidden = !shouldShow;
      if (shouldShow) visibleCount++;
    });

    filterMessage.textContent = `${visibleCount} projet(s) affiché(s).`;
  });
});

// Formulaire de démonstration : aucun message n'est réellement envoyé.
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.querySelector("#name").value.trim();
  formMessage.textContent = `Merci ${name} ! Ceci est une démonstration : aucun e-mail n'a été envoyé.`;
  contactForm.reset();
});

// Année automatique dans le pied de page
document.querySelector("#year").textContent = new Date().getFullYear();
