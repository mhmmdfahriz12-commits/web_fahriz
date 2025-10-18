// Efek fade-in lembut saat load halaman
document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  main.style.opacity = "0";
  main.style.transition = "opacity 1.2s ease-out";
  setTimeout(() => { main.style.opacity = "1"; }, 200);

  const headings = document.querySelectorAll("main h2, main h3");
  headings.forEach(h => {
    h.innerHTML = h.textContent.split("").map(ch => `<span>${ch}</span>`).join("");
  });

  const glowEffect = () => {
    document.querySelectorAll("main span").forEach(span => {
      span.style.transition = "color 0.5s, text-shadow 0.5s";
      span.addEventListener("mouseover", () => {
        span.style.color = "#fff";
        span.style.textShadow = "0 0 10px #00e5ff";
      });
      span.addEventListener("mouseout", () => {
        span.style.color = "#00e5ff";
        span.style.textShadow = "none";
      });
    });
  };
  glowEffect();
});

const current = location.href;
document.querySelectorAll("nav a").forEach(link => {
  if (link.href === current) link.classList.add("active");
});

// Efek fade-in untuk foto profil
document.addEventListener("DOMContentLoaded", () => {
  const fotoProfil = document.querySelector(".foto-profil");
  if (fotoProfil) {
    fotoProfil.style.opacity = "0";
    fotoProfil.style.transition = "opacity 1.5s ease-in-out";
    setTimeout(() => {
      fotoProfil.style.opacity = "1";
    }, 300);
  }
});
// === Highlight menu navbar otomatis berdasarkan halaman yang dibuka ===

// Tunggu sampai seluruh dokumen siap
document.addEventListener("DOMContentLoaded", function () {
  // Ambil semua elemen link di navbar
  const navLinks = document.querySelectorAll("nav a");

  // Ambil nama file halaman yang sedang aktif (contoh: "about.html")
  const currentPage = window.location.pathname.split("/").pop();

  // Loop setiap link dan tambahkan class "active" jika cocok
  navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("nav ul");

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
});
