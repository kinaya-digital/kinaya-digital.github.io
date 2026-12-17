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

  var portfolioItems = [
    {
      title: "KINAYA — Kios Digital Masyarakat",
      category: "Website UMKM / Landing Page",
      description: "Website profil dan katalog layanan KINAYA yang dirancang untuk memperkenalkan layanan digital kepada masyarakat dan pelaku UMKM.",
      url: "https://katalog-kinaya-digital.pages.dev/",
      desktopImage: "assets/image/sample-katalog-umkm-desktop.png",
      mobileImage: "assets/image/sample-katalog-umkm-mobile.png"
    },
    {
      title: "Katalog Menu Cafe Haju",
      category: "Katalog Produk / Menu Digital",
      description: "Katalog menu digital yang membantu pelanggan melihat pilihan makanan dan minuman sampai melakukan order secara praktis melalui smartphone.",
      url: "https://katalog-menu-cafe-haju.pages.dev/",
      desktopImage: "assets/image/sample-katalog-menu-desktop.png",
      mobileImage: "assets/image/sample-katalog-menu-mobile.png"
    },
    {
      title: "Wedding Invitation — Anggun & Deco",
      category: "Undangan Digital",
      description: "Undangan pernikahan digital dengan desain elegan dan personal untuk menyampaikan informasi acara kepada keluarga dan kerabat.",
      url: "https://wedding-invitation-anggun-deco.pages.dev/",
      desktopImage: "assets/image/sample-wedding-invitation-desktop.png",
      mobileImage: "assets/image/sample-wedding-invitation-mobile.png"
    },
    {
      title: "CV & Portfolio — Juliandi Pratama",
      category: "CV Digital / Personal Branding",
      description: "Website CV dan portfolio personal untuk menampilkan profil, pengalaman kerja, keahlian, serta perjalanan profesional dalam format digital.",
      url: "https://cv-juliandi-pratama.pages.dev/",
      desktopImage: "assets/image/sample-cv-desktop.png",
      mobileImage: "assets/image/sample-cv-mobile.png"
    }
  ];

  var portfolioList = document.querySelector("#portfolio-list");
  if (portfolioList) {
    portfolioList.innerHTML = portfolioItems.map(function (item, index) {
      var number = String(index + 1).padStart(3, "0");
      var whatsappMessage = "Halo KINAYA, saya melihat portfolio " + item.title + ". Saya tertarik membuat website dengan konsep serupa. Boleh konsultasi lebih lanjut?";
      return (
        '<article class="portfolio-card">' +
          '<div class="portfolio-copy">' +
            '<span class="portfolio-index">PORTFOLIO ' + number + '</span>' +
            '<span class="portfolio-badge">' + item.category + '</span>' +
            '<h3>' + item.title + '</h3>' +
            '<p>' + item.description + '</p>' +
            '<div class="portfolio-actions">' +
              '<a class="button button-primary" href="' + item.url + '" target="_blank" rel="noopener noreferrer">Lihat Website <span aria-hidden="true">↗</span></a>' +
              '<a class="button button-outline" href="#kontak" data-whatsapp="' + whatsappMessage + '">Konsultasi Proyek</a>' +
            '</div>' +
          '</div>' +
          '<div class="portfolio-preview" aria-label="Preview desktop dan mobile ' + item.title + '">' +
            '<div class="browser-mockup">' +
              '<div class="browser-toolbar" aria-hidden="true"><span></span><span></span><span></span><i></i></div>' +
              '<div class="desktop-viewport"><img src="' + item.desktopImage + '" alt="Tampilan desktop website ' + item.title + '" loading="lazy"></div>' +
            '</div>' +
            '<div class="phone-mockup">' +
              '<div class="phone-speaker" aria-hidden="true"></div>' +
              '<div class="phone-viewport"><img src="' + item.mobileImage + '" alt="Tampilan mobile website ' + item.title + '" loading="lazy"></div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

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