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
