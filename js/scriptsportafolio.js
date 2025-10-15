document.addEventListener("DOMContentLoaded", () => {
  console.log("Proyecto cargado correctamente");

  const hero = document.querySelector(".hero h2");
  if (hero) {
    hero.style.opacity = 0;
    hero.style.transition = "opacity 1.5s";
    setTimeout(() => (hero.style.opacity = 1), 300);
  }
});