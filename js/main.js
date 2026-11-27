const links = [
  { title: "Головна", href: "/" },
  { title: "Про нас", href: "/about" },
  { title: "Послуги", href: "/services" },
  { title: "Контакти", href: "/contacts" },
];

const root = document.querySelector("#root");

function createNavLinks(links) {
  return links.map( link => `<li><a href="${link.href}" 
    title="${link.title}">${link.title}</a></li>`).join("");
}

function createHeader(links) {
  return `
    <header class="header">
      <div class="logo">LOGO</div>

      <nav class="nav">
        <ul class="nav-list">
          ${createNavLinks(links)}
        </ul>
      </nav>
    </header>
  `;
}

root.insertAdjacentHTML("afterbegin", createHeader(links));

// document.querySelector(".nav").style.background = "#0f172a";
// document.querySelector(".header").style.display = "flex";
const header = document.querySelector(".header");
const logo = document.querySelector(".logo");
const nav = document.querySelector(".nav");
const navList = document.querySelector(".nav-list");
const navItems = document.querySelectorAll(".nav-list li");
const navLinks = document.querySelectorAll(".nav-list a");

header.style.display = "flex";
header.style.justifyContent = "space-between";
header.style.alignItems = "center";
header.style.padding = "20px";
header.style.backgroundColor = "#0f172a";
header.style.color = "white";

// 7. Стилізуємо logo
logo.style.fontSize = "24px";
logo.style.fontWeight = "bold";

// 8. Стилізуємо nav
nav.style.display = "flex";

// 9. Стилізуємо список
navList.style.display = "flex";
navList.style.alignItems = "center";
navList.style.gap = "24px";
navList.style.listStyle = "none";

// 10. Стилізуємо кожен пункт списку
navItems.forEach(item => {
  item.style.listStyle = "none";
});

navLinks.forEach(link => {
  link.style.color = "white";
  link.style.textDecoration = "none";
});
