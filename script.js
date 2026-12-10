
// TAHUN OTOMATIS
document.getElementById("tahun").textContent =
    new Date().getFullYear();

// MENU NAVIGASI
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("active");
});

// TUTUP MENU SETELAH DIKLIK
const menuLinks = document.querySelectorAll("#navbar a");

menuLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
    });
});

// ANIMASI KARTU PRODUK
const produkCards = document.querySelectorAll(".produk-card");

produkCards.forEach(function(card, index) {
    card.style.animation = "muncul 0.8s ease";
    card.style.animationDelay = (index * 0.1) + "s";
});

// PESAN KONSOL
console.log("Website Produk Lokal Puncak Jaya berhasil dibuka!");
