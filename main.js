// Html'den Elemaları Javascript'e çekme
const headerLinks = document.querySelector("#links");
const menuBtn = document.querySelector("#menu-btn");

// menuBtn'e tıklanınca nav kısmını aç-kapa yap

menuBtn.addEventListener("click", () => {
  headerLinks.classList.toggle("active");
});
