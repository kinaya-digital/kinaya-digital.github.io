(function () {
  "use strict";

  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector("#primary-nav");

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Buka menu navigasi");
    navigation.classList.remove("is-open");
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Buka menu navigasi" : "Tutup menu navigasi");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 700) closeMenu();
    });
  }

  var year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  var rawNumber = window.KINAYA_CONFIG && window.KINAYA_CONFIG.whatsappNumber;
  var phoneNumber = typeof rawNumber === "string" ? rawNumber.replace(/\D/g, "") : "";
  var validNumber = phoneNumber.length >= 8 && phoneNumber.length <= 15;
  var contactStatus = document.querySelector("#contact-status");
  var whatsappLinks = document.querySelectorAll("[data-whatsapp]");

  if (validNumber) {
    whatsappLinks.forEach(function (link) {
      var message = link.getAttribute("data-whatsapp") || "Halo KINAYA, saya ingin bertanya tentang layanan KINAYA.";
      link.href = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    if (contactStatus) {
      contactStatus.textContent = "Pesan akan terbuka di WhatsApp untuk kamu tinjau sebelum dikirim.";
    }
  }
})();