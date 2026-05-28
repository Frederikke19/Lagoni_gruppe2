const burger = document.querySelector(".f_burger");
const nav = document.querySelector(".f_nav");

if (burger && nav) {
  burger.addEventListener("click", () => {
    const isOpen = burger.classList.toggle("active");
    nav.classList.toggle("active");
    burger.setAttribute("aria-expanded", isOpen);
  });
}
