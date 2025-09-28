const openBtn = document.getElementById("openBtn");
const sideNav = document.getElementById("sideNav");
const content = document.getElementById("content");

openBtn.addEventListener("click", () => {
  sideNav.classList.toggle("active");
  content.classList.remove("hidden");
});

document.addEventListener("click", (e) => {
  if (!sideNav.contains(e.target) && e.target !== openBtn) {
    sideNav.classList.remove("active");
  }
});

document.getElementById("topBtn").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});