const footer = document.getElementById("site-footer");

function onScroll() {
  const scrolled = window.scrollY + window.innerHeight;
  const pageHeight = document.documentElement.scrollHeight;
  if (scrolled >= pageHeight - 100) {
    footer.classList.add("visible");
  } else {
    footer.classList.remove("visible");
  }
}

window.addEventListener("scroll", onScroll);
onScroll();
