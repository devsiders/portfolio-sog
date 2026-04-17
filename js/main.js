/* ═══════════════════════════════════════════════════════════════
   script.js — Portfolio Mathias Dev
   ═══════════════════════════════════════════════════════════════ */

/* ─── 1. Navbar: añadir clase "scrolled" al hacer scroll ──────── */
(function initNavbar() {
  const navbar = document.getElementById("navbar");

  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll(); // ejecutar al cargar por si ya hay scroll
})();

/* ─── 2. Navbar: marcar link activo según sección visible ─────── */
(function initActiveNavLinks() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function setActiveLink() {
    let currentSection = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + currentSection) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();
})();

/* ─── 3. Scroll Reveal: animar elementos con clase .reveal ────── */
(function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  // Usamos IntersectionObserver para detectar cuándo el elemento es visible
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Una vez animado, dejamos de observarlo
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12, // se activa cuando el 12% del elemento es visible
      rootMargin: "0px 0px -40px 0px", // pequeño offset inferior
    },
  );

  revealElements.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ─── 4. Cerrar menú móvil al hacer click en un link ─────────── */
(function initMobileMenuClose() {
  const navLinks = document.querySelectorAll(".nav-link");
  const navCollapse = document.getElementById("navMenu");

  // Necesitamos la instancia de Bootstrap Collapse
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      // Solo actuar si el menú está abierto (en móvil)
      if (navCollapse.classList.contains("show")) {
        var bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });
})();

/* ─── 5. Typing effect en hero-role ─────────────────────────────
   Pequeño efecto de cursor parpadeante al final del rol
   Es sutil: solo agrega un cursor al elemento ya existente        */
(function initCursorBlink() {
  const heroRole = document.querySelector(".hero-role");
  if (!heroRole) return;

  // Crear elemento cursor
  var cursor = document.createElement("span");
  cursor.textContent = "|";
  cursor.style.cssText = [
    "color: #1D9BFF",
    "font-weight: 300",
    "margin-left: 2px",
    "animation: blinkCursor 1.1s step-end infinite",
    "display: inline-block",
  ].join(";");

  // Agregar keyframes al documento una sola vez
  if (!document.getElementById("cursor-style")) {
    var style = document.createElement("style");
    style.id = "cursor-style";
    style.textContent =
      "@keyframes blinkCursor { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }";
    document.head.appendChild(style);
  }

  heroRole.appendChild(cursor);

  // Remover el cursor después de 4 segundos (efecto natural)
  setTimeout(function () {
    cursor.style.transition = "opacity 0.6s";
    cursor.style.opacity = "0";
    setTimeout(function () {
      cursor.remove();
    }, 700);
  }, 4000);
})();

/* ─── 6. Stagger reveal: retrasos escalonados por sección ────────
   Aplica delay progresivo a los .reveal dentro de cada sección    */
(function initRevealStagger() {
  const sections = document.querySelectorAll("section");

  sections.forEach(function (section) {
    var revealItems = section.querySelectorAll(".reveal");

    revealItems.forEach(function (item, index) {
      // Delay escalonado: 0ms, 80ms, 160ms, 240ms...
      item.style.transitionDelay = index * 80 + "ms";
    });
  });
})();

/* ─── 7. Smooth scroll para links internos ───────────────────────
   Refuerzo por si Bootstrap no lo hace en todos los navegadores    */
(function initSmoothScroll() {
  var internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var targetId = link.getAttribute("href");

      // Ignorar el link "#" solo (sin destino)
      if (targetId === "#") return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      var offset = 70; // altura del navbar fijo
      var targetPosition =
        target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });
})();

/* ─── 8. Highlight activo del navbar en el hero ─────────────────
   Cuando el scroll está al inicio, ningún link queda activo        */
(function initHeroActiveReset() {
  var navLinks = document.querySelectorAll(".nav-link");

  function resetIfAtTop() {
    if (window.scrollY < 80) {
      navLinks.forEach(function (link) {
        link.classList.remove("active");
      });
    }
  }

  window.addEventListener("scroll", resetIfAtTop, { passive: true });
})();
