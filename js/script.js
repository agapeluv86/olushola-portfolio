class PortfolioWebsite {
  constructor() {
    this.menuToggle = document.querySelector('.menu-toggle');
    this.navContent = document.querySelector('.nav-content');
    this.navLinks = [...document.querySelectorAll('.nav-link')];
    this.sections = [...document.querySelectorAll('main section[id]')];
    this.yearElement = document.querySelector('#year');
    this.init();
  }
  init() { this.bindMenuToggle(); this.bindNavigation(); this.bindScrollObserver(); this.setCurrentYear(); }
  bindMenuToggle() {
    if (!this.menuToggle || !this.navContent) return;
    this.menuToggle.addEventListener('click', () => {
      const isOpen = this.navContent.classList.toggle('open');
      this.menuToggle.setAttribute('aria-expanded', String(isOpen));
      this.menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });
  }
  bindNavigation() { this.navLinks.forEach(link => link.addEventListener('click', () => this.closeMobileMenu())); }
  closeMobileMenu() {
    if (!this.navContent || !this.menuToggle) return;
    this.navContent.classList.remove('open');
    this.menuToggle.setAttribute('aria-expanded', 'false');
    this.menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }
  bindScrollObserver() {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      this.navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }), { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
    this.sections.forEach(section => observer.observe(section));
  }
  setCurrentYear() { if (this.yearElement) this.yearElement.textContent = new Date().getFullYear(); }
}
document.addEventListener('DOMContentLoaded', () => new PortfolioWebsite());


document.addEventListener("DOMContentLoaded", () => {

    const projectImages = document.querySelectorAll(".project-image");

    const lightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeButton = document.getElementById("lightboxClose");

    if (!lightbox || !lightboxImage || !closeButton) {
        return;
    }

    // OPEN IMAGE PREVIEW
    function openLightbox(image) {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.classList.add("lightbox-open");

        closeButton.focus();
    }

    // CLOSE IMAGE PREVIEW
    function closeLightbox() {
        lightbox.classList.remove("active");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.classList.remove("lightbox-open");

        lightboxImage.src = "";
    }

    // CLICK IMAGE TO OPEN
    projectImages.forEach((image) => {

        image.addEventListener("click", () => {
            openLightbox(image);
        });

        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");
        image.setAttribute("aria-label", "View larger image: " + image.alt);

        image.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(image);
            }
        });
    });

    // CLOSE BUTTON
    closeButton.addEventListener("click", closeLightbox);

    // CLICK OUTSIDE IMAGE TO CLOSE
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // ESCAPE KEY TO CLOSE
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }
    });

});

document.addEventListener("DOMContentLoaded", function () {
    const backTop = document.querySelector(".back-top");

    if (backTop) {
        backTop.addEventListener("click", function (event) {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});

