/* Visión Ramírez — interacciones del prototipo (sin dependencias). */
const BOOKING = "https://agendamiento.visionramirez.com/cita";
const WA = "573128341485";
document.documentElement.classList.add("js");

/* ---------- Formulario por pasos ---------- */
const PROCS = {
  "Cirugía láser refractiva (Lasik)": { short: "Lasik", qs: [
    { id: "defecto", q: "¿Qué defecto tienes diagnosticado?", t: "choice", o: ["Miopía", "Astigmatismo", "Hipermetropía", "Varios / no sé"] },
    { id: "uso", q: "¿Qué usas hoy para ver bien?", t: "choice", o: ["Gafas", "Lentes de contacto", "Ambos"] },
    { id: "estable", q: "¿Tu fórmula ha cambiado en el último año?", t: "choice", o: ["No, está estable", "Sí, ha cambiado", "No lo sé"] },
    { id: "cond", q: "¿Te han dicho que tienes alguna condición en los ojos?", t: "choice", o: ["Ninguna", "Queratocono o córnea delgada", "Ojo seco", "Otra / no sé"] },
    { id: "examen", q: "¿Tienes un examen o fórmula reciente?", t: "choice", o: ["Sí, lo puedo enviar", "No"] } ] },
  "Presbicia (vista cansada)": { short: "Presbicia", qs: [
    { id: "dif", q: "¿Qué es lo que más te cuesta?", t: "choice", o: ["Leer", "El celular", "El computador", "Varias cosas"] },
    { id: "uso", q: "¿Qué usas ahora?", t: "choice", o: ["Gafas de lectura", "Progresivos / bifocales", "Lentes de contacto", "Nada"] },
    { id: "cat", q: "¿Te han dicho que tienes catarata?", t: "choice", o: ["Sí", "No", "No lo sé"] },
    { id: "cx", q: "¿Has tenido cirugía en los ojos?", t: "choice", o: ["No", "Sí (cuéntanos cuál al final)"] } ] },
  "Queratocono / Cross Linking": { short: "Queratocono", qs: [
    { id: "dx", q: "¿Ya tienes diagnóstico de queratocono?", t: "choice", o: ["Sí", "Sospecha, quiero confirmarlo", "No lo sé"] },
    { id: "edaddx", q: "¿Hace cuánto te lo diagnosticaron?", t: "choice", o: ["Menos de 1 año", "1 a 5 años", "Más de 5 años", "No aplica"] },
    { id: "trat", q: "¿Qué tratamiento has tenido?", t: "choice", o: ["Ninguno", "Lentes rígidos", "Cross Linking", "Anillos intraestromales"] },
    { id: "fro", q: "¿Te frotas mucho los ojos o tienes alergias?", t: "choice", o: ["Sí", "No"] },
    { id: "topo", q: "¿Tienes topografía corneal reciente?", t: "choice", o: ["Sí, la puedo enviar", "No"] } ] },
  "Catarata": { short: "Catarata", qs: [
    { id: "sint", q: "¿Qué notas?", t: "choice", o: ["Visión con neblina", "Deslumbramiento", "Dificultad para conducir o leer", "Varias cosas"] },
    { id: "ojos", q: "¿En qué ojo?", t: "choice", o: ["Derecho", "Izquierdo", "Ambos"] },
    { id: "dx", q: "¿Ya te dijeron que tienes catarata?", t: "choice", o: ["Sí", "No, tengo dudas"] },
    { id: "sal", q: "¿Tienes diabetes o hipertensión?", t: "choice", o: ["Ninguna", "Diabetes", "Hipertensión", "Ambas"] },
    { id: "lente", q: "¿Te interesa un lente que reduzca el uso de gafas?", t: "choice", o: ["Sí, cuéntenme las opciones", "Aún no sé"] } ] },
  "Valoración general": { short: "Valoración", qs: [
    { id: "motivo", q: "¿Cuál es tu motivo de consulta?", t: "choice", o: ["Dejar las gafas", "Visión borrosa", "Control o chequeo", "Otro"] },
    { id: "uso", q: "¿Usas gafas o lentes de contacto?", t: "choice", o: ["Gafas", "Lentes de contacto", "Ambos", "Ninguno"] } ] }
};
const dlg = document.getElementById("cita");
let st = null;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function steps() {
  const p = PROCS[st.proc];
  const s = [{ k: "proc" }];
  if (st.proc) { p.qs.forEach(q => s.push({ k: "q", q })); s.push({ k: "who" }); }
  return s;
}
function render() {
  const S = steps(), cur = S[st.i], total = Math.max(S.length, 3);
  let h = `<div class="wz-top"><div class="wz-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${st.i + 1}"><i style="width:${Math.round(((st.i + 1) / total) * 100)}%"></i></div><button type="button" class="wz-x" data-close aria-label="Cerrar">×</button></div>`;
  if (cur.k === "proc") {
    h += `<h3 id="wz-t">¿Qué te gustaría consultar?</h3><p class="note">Con 5 preguntas rápidas la asistente ya sabrá cómo ayudarte.</p><div class="wz-opts">` +
      Object.keys(PROCS).map(k => `<button type="button" class="wz-o${st.proc === k ? " on" : ""}" data-proc="${esc(k)}">${esc(k)}</button>`).join("") + `</div>`;
  } else if (cur.k === "q") {
    const q = cur.q;
    h += `<h3 id="wz-t">${esc(q.q)}</h3><div class="wz-opts">` +
      q.o.map(o => `<button type="button" class="wz-o${st.a[q.id] === o ? " on" : ""}" data-ans="${q.id}" data-v="${esc(o)}">${esc(o)}</button>`).join("") + `</div>`;
  } else {
    h += `<h3 id="wz-t">Último paso: tus datos</h3><form id="wz-who" class="wz-form" novalidate>
      <label>Nombre<input name="nombre" autocomplete="name" required value="${esc(st.who.nombre || "")}"></label>
      <label>Edad<input name="edad" type="number" min="1" max="110" inputmode="numeric" required value="${esc(st.who.edad || "")}"></label>
      <label>Ciudad<input name="ciudad" autocomplete="address-level2" value="${esc(st.who.ciudad || "Pereira")}"></label>
      <label>Horario preferido<select name="horario"><option>Mañana</option><option>Tarde</option><option>Sábado</option><option>Me da igual</option></select></label>
      <label>¿Algo más que quieras contarnos? (opcional)<textarea name="nota" rows="2">${esc(st.who.nota || "")}</textarea></label>
      <label class="chk"><input type="checkbox" name="ok" required> Autorizo el uso de estos datos para gestionar mi cita.</label>
      <p class="note">Los datos viajan solo en el mensaje que tú envías; este sitio no los guarda.</p>
      <p class="wz-err" id="wz-err" hidden>Completa nombre, edad y la autorización.</p>
      <div class="wz-end"><button class="btn" type="submit" value="wa">Enviar a WhatsApp</button><button class="btn ghost" type="submit" value="web">Agendar en línea</button></div></form>`;
  }
  if (st.i > 0) h += `<button type="button" class="wz-back" data-back>← Atrás</button>`;
  dlg.innerHTML = h;
  dlg.querySelector(".wz-o.on, .wz-o, input")?.focus({ preventScroll: true });
}
function openWizard(proc) {
  st = { i: 0, proc: PROCS[proc] ? proc : "", a: {}, who: {}, via: "wa" };
  if (st.proc) st.i = 1;
  render();
  dlg.showModal();
}
function message() {
  const p = PROCS[st.proc], w = st.who, L = ["*Solicitud de valoración · Visión Ramírez*", `Interés: ${st.proc}`];
  p.qs.forEach(q => st.a[q.id] && L.push(`• ${q.q} ${st.a[q.id]}`));
  L.push("", `Nombre: ${w.nombre}`, `Edad: ${w.edad}`, `Ciudad: ${w.ciudad || "—"}`, `Horario preferido: ${w.horario}`);
  if (w.nota) L.push(`Comentario: ${w.nota}`);
  L.push("", `Origen: sitio web (${location.pathname.split("/").pop() || "inicio"})`);
  return L.join("\n");
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-cita],[data-proc],[data-ans],[data-back],[data-close]");
  if (!t) return;
  if (t.matches("[data-cita]")) { e.preventDefault(); return openWizard(t.dataset.cita); }
  if (t.matches("[data-close]")) return dlg.close();
  if (t.matches("[data-back]")) { st.i = Math.max(0, st.i - 1); return render(); }
  if (t.matches("[data-proc]")) { st.proc = t.dataset.proc; st.a = {}; st.i = 1; return render(); }
  if (t.matches("[data-ans]")) { st.a[t.dataset.ans] = t.dataset.v; st.i++; return render(); }
});
dlg?.addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  if (!d.nombre?.trim() || !d.edad || !f.ok.checked) { document.getElementById("wz-err").hidden = false; return; }
  st.who = d;
  const via = e.submitter?.value;
  if (via === "web") {
    location.href = BOOKING + "?" + new URLSearchParams({ procedimiento: PROCS[st.proc].short, edad: d.edad, origen: "web" });
  } else {
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(message()), "_blank", "noopener");
  }
  window.dataLayer?.push({ event: "cita_prefill", via, procedimiento: st.proc });
  dlg.close();
});
dlg?.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

/* ---------- Videos: nada carga hasta que el visitante pulsa ---------- */
document.querySelectorAll(".vid[data-yt],.vid[data-ig]").forEach(v => {
  if (v.dataset.yt) { v.style.backgroundColor = "#0b1f3a"; v.style.backgroundImage = `linear-gradient(transparent 40%,rgba(11,31,58,.9)),url(https://i.ytimg.com/vi/${v.dataset.yt}/hqdefault.jpg)`; v.style.backgroundSize = "cover"; v.style.backgroundPosition = "center"; }
  v.addEventListener("click", () => {
    const src = v.dataset.yt ? `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0` : `https://www.instagram.com/reel/${v.dataset.ig}/embed/`;
    const ar = getComputedStyle(v).aspectRatio;
    v.outerHTML = `<iframe class="vid" style="aspect-ratio:${ar};border:0;background:#000" src="${src}" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
  });
});

/* ---------- Movimiento: aparición al desplazar y contadores ---------- */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const io = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in"); io.unobserve(en.target);
  const c = en.target.querySelector("[data-count]") || (en.target.matches("[data-count]") ? en.target : null);
  if (c && !calm) { const to = +c.dataset.count, t0 = performance.now(); const tick = n => { const k = Math.min(1, (n - t0) / 1200); c.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
}), { threshold: .05, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".rv").forEach(el => io.observe(el));

/* ---------- Galería (scroller nativo con botones y flechas) ---------- */
document.querySelectorAll(".gal-wrap").forEach(w => {
  const g = w.querySelector(".gal"), step = () => (g.querySelector("figure")?.offsetWidth || 300) + 16;
  const go = d => g.scrollBy({ left: d * step(), behavior: calm ? "auto" : "smooth" });
  w.querySelector(".prev")?.addEventListener("click", () => go(-1));
  w.querySelector(".next")?.addEventListener("click", () => go(1));
  g.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
});

/* ---------- Simulador de visión ---------- */
const SIM = {
  miopia:{far:"6px",near:"0px",cap:"<b>Miopía.</b> Lo lejano se ve borroso y lo cercano, nítido. Pasa cuando la luz enfoca antes de la retina. El láser Excimer remodela la córnea para que enfoque donde debe.",cta:"Cirugía láser refractiva (Lasik)"},
  hipermetropia:{far:"1.5px",near:"4px",cap:"<b>Hipermetropía.</b> Cuesta ver de cerca y, con esfuerzo, también de lejos; puede dar dolor de cabeza y cansancio. La luz enfoca detrás de la retina.",cta:"Cirugía láser refractiva (Lasik)"},
  astigmatismo:{far:"1.5px",near:"1px",gh:.5,gy:"7px",nsh:"0 4px 0 rgba(20,38,59,.35)",cap:"<b>Astigmatismo.</b> La córnea es ovalada, como un balón de fútbol americano, y las imágenes se ven dobles o estiradas.",cta:"Cirugía láser refractiva (Lasik)"},
  presbicia:{far:"0px",near:"5px",cap:"<b>Presbicia.</b> Desde los 40, el lente interno del ojo se endurece y cuesta leer de cerca. Hay láser, lentes multifocales y un manejo no quirúrgico con gotas.",cta:"Presbicia (vista cansada)"},
  catarata:{far:"2.5px",near:"2.5px",ct:.72,br:1.1,sp:.5,gl:.6,cap:"<b>Catarata.</b> El lente natural se opaca como un vidrio empañado: neblina y deslumbramiento. Se reemplaza por un lente nuevo en una cirugía de unos 15 minutos, sin puntos.",cta:"Catarata"},
  queratocono:{far:"3px",near:"3px",gh:.45,gx:"6px",gy:"-6px",nsh:"3px -3px 0 rgba(20,38,59,.35)",cap:"<b>Queratocono.</b> La córnea se debilita y se abomba como un cono: la visión se distorsiona y la fórmula cambia seguido. Se puede frenar con Cross Linking.",cta:"Queratocono / Cross Linking"}
};
const AFTER = {far:"0px",near:"0px",gh:0,gx:"0px",gy:"0px",ct:1,br:1,sp:0,gl:0,nsh:"none"};
document.querySelectorAll(".sim").forEach(root => {
  const stage = root.querySelector(".sim-stage"), cap = root.querySelector("[data-cap]"), cta = root.querySelector("[data-simcta]");
  const badge = root.querySelector("[data-badge]"), sw = root.querySelector(".sw");
  let cond = root.dataset.sim || "miopia", when = "before";
  const apply = () => {
    const c = { ...AFTER, ...(when === "before" ? SIM[cond] : {}) };
    const set = (k, v) => stage.style.setProperty(k, v);
    set("--far", c.far); set("--near", c.near); set("--gh", c.gh); set("--gx", c.gx); set("--gy", c.gy);
    set("--ct", c.ct); set("--br", c.br); set("--sp", c.sp); set("--gl", c.gl); set("--nsh", c.nsh);
    badge.textContent = when === "before" ? "Hoy" : "Con tratamiento";
    cap.innerHTML = when === "before" ? SIM[cond].cap : "<b>Con el tratamiento adecuado</b>, la imagen se enfoca. El Dr. Ramírez define en la valoración qué opción te corresponde y qué resultado es realista en tu caso.";
    cta.dataset.cita = SIM[cond].cta;
    root.querySelectorAll(".seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === cond));
    sw.dataset.v = when; sw.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === when));
  };
  root.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => { cond = b.dataset.c; when = "before"; apply(); }));
  sw.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { when = b.dataset.v; apply(); }));
  apply();
});
