// Smooth scroll navigation
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

// Floating animation effect on scroll
window.addEventListener("scroll", () => {
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let position = card.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0px)";
      card.style.transition = "0.6s ease";
    } else {
      card.style.opacity = "0.5";
      card.style.transform = "translateY(20px)";
    }
  });
});

// Initial animation setup
document.querySelectorAll(".card").forEach(card => {
  card.style.opacity = "0.5";
  card.style.transform = "translateY(20px)";
});