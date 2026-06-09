document.addEventListener("DOMContentLoaded", function () {
  var menuToggle = document.getElementById("menu");
  var topnav = document.getElementById("myTopnav");

  if (menuToggle && topnav) {
    menuToggle.addEventListener("click", function (e) {
      e.preventDefault();
      topnav.classList.toggle("responsive");
    });
  } else {
    console.warn("Navigation elements not found: menu toggle or topnav missing");
  }
});

window.addEventListener("error", function (e) {
  if (e.target && e.target.tagName === "IMG") {
    console.warn("Failed to load image:", e.target.src);
    return;
  }
  if (e.target && (e.target.tagName === "SCRIPT" || e.target.tagName === "LINK")) {
    console.warn("Failed to load resource:", e.target.src || e.target.href);
    return;
  }
}, true);
