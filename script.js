// Boton Leer Mas / Mostrar Menos
document.querySelectorAll("[data-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-toggle");
    const full = document.getElementById(id + "-full");
    const showing = full.classList.toggle("visible");
    btn.textContent = showing ? "Mostrar menos" : "Leer Mas";
    btn.setAttribute("aria-expanded", showing);
  });
});

// Boton Copiar Enlace
function copyLink(hash) {
  const url = location.origin + location.pathname + hash;
  navigator.clipboard?.writeText(url).then(
    () => {
      alert("Enlace copiado al portapapeles");
    },
    () => {
      prompt("Copy this link:", url);
    }
  );
}

// Filtro de Articulos
const filterInput = document.getElementById("filter");
filterInput.addEventListener("input", () => applyFilter(filterInput.value));

function applyFilter(q) {
  if (typeof q !== "string") return;
  const query = q.trim().toLowerCase();
  filterInput.value = q;
  document.querySelectorAll(".feed article.card").forEach((card) => {
    const text = (card.textContent || "").toLowerCase();
    const show = query === "" || text.includes(query);
    card.style.display = show ? "" : "none";
  });
}

// condicional para abrir secciones segun el hash en la URL
if (location.hash) {
  const id = location.hash.replace("#", "");
  setTimeout(() => {
    const btn = document.querySelector(`[data-toggle="${id}"]`);
    if (btn) btn.click();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 350);
}
