console.log("Portfolio loaded 🚀");
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    console.log("Navigating to:", this.getAttribute("href"));
  });
});

const links = document.querySelectorAll("nav a");

links.forEach(link => {
  if (link.href === window.location.href) {
    link.style.color = "#4f46e5";
  }
});

const themeBtn = document.createElement("button");
themeBtn.innerText = "Toggle Theme 🌙";
themeBtn.style.position = "fixed";
themeBtn.style.bottom = "20px";
themeBtn.style.right = "20px";
themeBtn.style.padding = "10px";
themeBtn.style.border = "none";
themeBtn.style.borderRadius = "8px";
themeBtn.style.cursor = "pointer";

document.body.appendChild(themeBtn);

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".hero, .card, section").forEach(el => {
  el.classList.add("hidden");
  observer.observe(el);
});


const nav = document.querySelector("nav");

const menuBtn = document.createElement("button");
menuBtn.innerText = "☰ Menu";
menuBtn.style.position = "fixed";
menuBtn.style.top = "10px";
menuBtn.style.left = "10px";
menuBtn.style.padding = "8px";
menuBtn.style.border = "none";
menuBtn.style.cursor = "pointer";

document.body.appendChild(menuBtn);

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("show-nav");
});