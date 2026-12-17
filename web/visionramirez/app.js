// Prefilled appointment flow: opens a short form, then sends context to booking and WhatsApp.
// Nothing is stored; the data only travels in the URL / WhatsApp message the patient chooses to send.
const BOOKING = "https://agendamiento.visionramirez.com/cita";
const WA = "573128341485";
const dlg = document.getElementById("cita");
const form = document.getElementById("cita-form");
document.querySelectorAll("[data-cita]").forEach(b => b.addEventListener("click", e => {
  e.preventDefault();
  if (form) form.procedimiento.value = b.dataset.cita || "";
  dlg.showModal();
}));
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => dlg.close()));
function build() {
  const d = Object.fromEntries(new FormData(form));
  const lines = [
    "Hola, quiero agendar una valoración en Visión Ramírez.",
    d.procedimiento && "Interés: " + d.procedimiento,
    d.nombre && "Nombre: " + d.nombre,
    d.edad && "Edad: " + d.edad,
    d.gafas && "Uso de gafas/lentes: " + d.gafas,
    d.nota && "Comentario: " + d.nota,
    "Origen: sitio web"
  ].filter(Boolean);
  return { d, text: lines.join("\n") };
}
form?.addEventListener("submit", e => {
  e.preventDefault();
  const { d, text } = build();
  const via = e.submitter?.value;
  if (via === "wa") {
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  } else {
    const q = new URLSearchParams({ procedimiento: d.procedimiento || "", edad: d.edad || "", origen: "web" });
    location.href = BOOKING + "?" + q;
  }
  dlg.close();
  window.dataLayer?.push({ event: "cita_prefill", via, procedimiento: d.procedimiento });
});

// Video facades: nothing loads from YouTube/Instagram until the visitor clicks (keeps the page fast).
document.querySelectorAll(".vid[data-yt],.vid[data-ig]").forEach(v => {
  if (v.dataset.yt) v.style.backgroundColor = "#0b1f3a", v.style.backgroundImage = `linear-gradient(transparent 40%,rgba(11,31,58,.9)),url(https://i.ytimg.com/vi/${v.dataset.yt}/hqdefault.jpg)`, v.style.backgroundSize = "cover", v.style.backgroundPosition = "center";
  v.addEventListener("click", () => {
    const src = v.dataset.yt ? `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0`
                             : `https://www.instagram.com/reel/${v.dataset.ig}/embed/`;
    const ar = getComputedStyle(v).aspectRatio; v.outerHTML = `<iframe class="vid" style="aspect-ratio:${ar};border:0;background:#000" src="${src}" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  });
});
