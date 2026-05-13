(function () {
  function goTo(dest) {
    if (!dest || dest === "#") return;
    if (dest.includes(".html")) { window.location.assign(dest); return; }
    if (dest.startsWith("#")) {
      const id = dest.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        try { history.replaceState(null, "", dest); } catch { }
        if (id === "contacto") focusContactForm();
      } else {
        window.location.hash = dest;
      }
    }
  }

  function focusContactForm() {
    const field = document.querySelector("#contacto-nombre");
    if (!field) return;
    window.setTimeout(() => field.focus(), 450);
  }

  document.body.addEventListener("click", (e) => {
    const navEl = e.target.closest("[data-nav]");
    if (!navEl) return;
    const dest = navEl.getAttribute("data-nav");
    if (!dest || !dest.trim()) return;
    e.preventDefault();
    goTo(dest.trim());
  });

  document.querySelectorAll('a[href$="#contacto"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (document.getElementById("contacto")) focusContactForm();
    });
  });

  if (window.location.hash === "#contacto") {
    window.setTimeout(focusContactForm, 300);
  }

  const formContacto = document.getElementById("form-contacto");
  if (formContacto) {
    const msg = document.getElementById("form-contacto-msg");
    formContacto.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!formContacto.reportValidity()) return;
      formContacto.reset();
      window.location.href = "gracias.html";
    });
  }

  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const currentItem = button.closest(".faq-item");
      if (!currentItem) return;
      document.querySelectorAll(".faq-item").forEach((item) => {
        if (item !== currentItem) item.classList.remove("active");
      });
      currentItem.classList.toggle("active");
    });
  });

  // Rellena el campo nombre si se llega desde otra página vía URL param
  const urlParams = new URLSearchParams(window.location.search);
  const nombreParam = urlParams.get("nombre");
  if (nombreParam) {
    const field = document.getElementById("contacto-nombre");
    if (field) {
      field.value = decodeURIComponent(nombreParam);
      const contactSection = document.getElementById("contacto");
      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
    }
  }
})();
