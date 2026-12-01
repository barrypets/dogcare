// Maqueta de la caja de reservas de barrypets, para enseñar en una demo cómo se reservaría
// dentro de la web. NO envía nada: todo pasa en el navegador. Se activa con
// barrypets.maqueta: true en config.js, y los servicios salen de barrypets.servicios.
// ponytail: huecos ocupados simulados (fijos por día), la caja real los pide a barrypets.
(() => {
  const C = window.CONFIG || CONFIG, B = C.barrypets, caja = document.querySelector(".barrypets-reservar");
  if (!caja || !B || !Array.isArray(B.servicios)) return;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const eur = n => n === 0 ? "Gratis" : n.toLocaleString("es-ES") + " €";
  const DIAS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"], MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const fecha = d => `${DIAS[d.getDay()]} ${d.getDate()} ${MESES[d.getMonth()]}`;
  const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  const horas = d => (B.horas || {})[d.getDay() === 0 || d.getDay() === 6 ? "finde" : "semana"] || [9 * 60, 20 * 60];

  const st = document.createElement("style");
  st.textContent = `
.barrypets-reservar{scroll-margin-top:96px}
.rd{background:#fff;border:1px solid var(--line);border-radius:var(--rc);overflow:hidden;text-align:left;box-shadow:0 30px 60px -40px rgba(16,22,26,.35)}
.rd-top{display:flex;align-items:center;gap:10px;padding:16px 20px;border-bottom:1px solid var(--line);font-size:14px;color:var(--mut)}
.rd-top button{all:unset;cursor:pointer;width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:var(--gris);color:var(--ink);font-size:18px}
.rd-top b{color:var(--ink);font-size:15px;flex:1}
.rd-paso{padding:20px;animation:rd-in .35s var(--out)}
@keyframes rd-in{from{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.rd-paso{animation:none}}
.rd-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.rd-tabs button,.rd-chip{all:unset;cursor:pointer;padding:9px 16px;border-radius:999px;border:1.5px solid var(--line);font-size:14px;font-weight:600;transition:transform .15s var(--out),background .2s,border-color .2s}
.rd-tabs button:active,.rd-chip:active,.rd-srv:active,.rd-go:active{transform:scale(.97)}
.rd-tabs button[aria-pressed=true],.rd-chip[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}
.rd-chip[disabled]{opacity:.35;cursor:not-allowed;text-decoration:line-through}
.rd-srv{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:14px;align-items:center;width:100%;padding:12px;border-radius:16px;transition:background .2s,transform .15s var(--out)}
.rd-srv:hover{background:var(--gris)}
.rd-srv img{width:64px;height:64px;border-radius:12px;object-fit:cover;flex:none;background:var(--c-soft)}
.rd-srv div{flex:1;min-width:0}.rd-srv b{display:block;font-size:16px}.rd-srv small{display:block;color:var(--mut);font-size:13px;line-height:1.4;margin-top:2px}
.rd-srv em{font-style:normal;font-weight:700;color:var(--c);white-space:nowrap;font-size:15px}
.rd h4{font-size:15px;margin:18px 0 10px}.rd h4:first-child{margin-top:0}
.rd-fila{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}
.rd-fila .rd-chip{flex:none;text-align:center}
.rd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:8px}.rd-grid .rd-chip{text-align:center}
.rd label{display:block;font-size:14px;font-weight:600;margin:12px 0 6px}
.rd input{width:100%;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid var(--line);border-radius:12px;background:#fff;color:var(--ink)}
.rd input:focus{outline:none;border-color:var(--c)}
.rd-res{background:var(--gris);border-radius:16px;padding:16px;margin-top:18px;font-size:15px}
.rd-res p{display:flex;justify-content:space-between;gap:12px;margin:4px 0}.rd-res p span{color:var(--mut)}
.rd-res .tot{border-top:1px solid var(--line);padding-top:10px;margin-top:10px;font-weight:700;font-size:17px}
.rd-go{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;text-align:center;margin-top:18px;padding:16px;border-radius:999px;background:var(--c);color:#fff;font-weight:700;transition:transform .15s var(--out),opacity .2s}
.rd-go[disabled]{opacity:.4;cursor:not-allowed}
.rd-nota{font-size:13px;color:var(--mut);text-align:center;margin-top:12px}
.rd-ok{text-align:center;padding:36px 20px}
.rd-ok i{width:64px;height:64px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;margin:0 auto 16px;font-size:30px;font-style:normal;animation:rd-pop .5s var(--out)}
@keyframes rd-pop{from{transform:scale(.5);opacity:0}}
.rd-perro{border:1.5px solid var(--line);border-radius:16px;padding:14px 16px;margin-bottom:12px}
.rd-perro label{margin-top:10px}.rd-ph{display:flex;justify-content:space-between;align-items:center}
.rd-quita,.rd-mas{all:unset;cursor:pointer;font-size:14px;font-weight:600;color:var(--c)}
.rd-mas{display:block;width:100%;box-sizing:border-box;text-align:center;padding:12px;border:1.5px dashed var(--line);border-radius:16px}
.rd-ok h3{font-size:24px;margin-bottom:6px}`;
  document.head.appendChild(st);

  const cats = [...new Set(B.servicios.map(s => s.cat))];
  const negocio = C.nombre || "el negocio";
  // confirma: true = cada reserva es una solicitud que el negocio revisa (su precio final puede cambiar)
  let r = { cat: cats[0] };
  const unPerro = () => ({ nombre: "", talla: r.s && r.s.tallas && r.s.tallas.length === 1 ? 0 : undefined });
  const precioPerro = p => r.s.tallas ? (p.talla === undefined ? 0 : r.s.tallas[p.talla][1]) : r.s.precio;
  const precio = () => r.perros.reduce((t, p) => t + precioPerro(p), 0) * (r.s.noches ? (r.noches || 0) : 1);
  const desde = s => (s.tallas ? "desde " + eur(Math.min(...s.tallas.map(t => t[1]))) : (s.desde ? "desde " : "") + eur(s.precio)) + (s.noches ? " / noche" : "");
  const pasos = ["servicio", "cuando", "perros", "datos", "ok"];
  const top = (t, atras) => `<div class="rd-top">${atras ? `<button data-atras aria-label="Atrás">‹</button>` : ""}<b>${esc(t)}</b></div>`;

  const dias = [...Array(14)].map((_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); return d; });
  const huecos = d => {
    const [a, z] = horas(d), dur = r.s.min || 60, out = [];
    const ahora = new Date(), hoy = d.toDateString() === ahora.toDateString() ? ahora.getHours() * 60 + ahora.getMinutes() : -1;
    for (let m = a; m + dur <= z; m += 30) if (m > hoy) out.push(m);
    if (!out.length && a > hoy) out.push(a);   // jornadas largas: entrada a la hora de abrir
    return out.map((m, i) => ({ m, lleno: (d.getDate() * 7 + i * 3) % 5 === 0 && i > 0 }));
  };
  const listoCuando = () => r.s.noches ? r.noches > 0 : r.hora !== undefined;
  const listosPerros = () => r.perros.every(p => p.nombre && (!r.s.tallas || p.talla !== undefined));
  const listosDatos = () => r.nombre && r.tel;
  const cuandoTxt = () => r.s.noches
    ? `del ${fecha(new Date(r.entra + "T00:00"))} al ${fecha(new Date(r.sale + "T00:00"))}`
    : `el ${fecha(dias[r.dia])} a las ${hm(r.hora)}`;
  const quien = () => { const n = r.perros.map(p => p.nombre); return n.length > 1 ? n.slice(0, -1).join(", ") + " y " + n.at(-1) : n[0]; };

  function resumen() {
    if (!listoCuando()) return "";
    const conPrecio = r.paso !== "cuando" && listosPerros();
    return `<div class="rd-res"><p><span>Servicio</span>${esc(r.s.nombre)}</p>
      <p><span>Cuándo</span>${cuandoTxt().replace(/^el /, "")}</p>${r.s.noches ? `<p><span>Noches</span>${r.noches}</p>` : ""}
      ${conPrecio ? r.perros.map(p => `<p><span>${esc(p.nombre)}${r.s.tallas ? " · " + esc(r.s.tallas[p.talla][0]) : ""}</span>${eur(precioPerro(p) * (r.s.noches ? r.noches : 1))}</p>`).join("") +
        `<p class="tot"><span>${B.confirma ? "Precio orientativo" : "Total"}</span>${r.s.desde ? "desde " : ""}${eur(precio())}</p>` : ""}</div>`;
  }

  function pinta() {
    let h = "";
    if (r.paso === undefined || r.paso === "servicio") {
      h = top("Elige el servicio") + `<div class="rd-paso"><div class="rd-tabs">${cats.map(c => `<button data-cat="${esc(c)}" aria-pressed="${c === r.cat}">${esc(c)}</button>`).join("")}</div>
        ${B.servicios.map((s, i) => s.cat !== r.cat ? "" : `<button class="rd-srv" data-s="${i}">${s.foto ? `<img src="${esc(s.foto)}" alt="">` : ""}<div><b>${esc(s.nombre)}</b><small>${esc(s.texto || "")}</small></div><em>${desde(s)}</em></button>`).join("")}</div>`;
    } else if (r.paso === "cuando") {
      const s = r.s;
      h = top(s.nombre, true) + `<div class="rd-paso">` +
        (s.noches
          ? `<h4>Fechas</h4><label for="rd-in">Entrada</label><input type="date" id="rd-in" min="${iso(dias[0])}" value="${r.entra || ""}"><label for="rd-out">Salida</label><input type="date" id="rd-out" min="${r.entra || iso(dias[1])}" value="${r.sale || ""}">`
          : `<h4>Día</h4><div class="rd-fila">${dias.map((d, i) => `<button class="rd-chip" data-dia="${i}" aria-pressed="${r.dia === i}">${fecha(d)}</button>`).join("")}</div>` +
            (r.dia !== undefined ? `<h4>Hora de entrada</h4>` + (huecos(dias[r.dia]).length ? '' : `<p class="rd-nota" style="text-align:left">Ese día ya no quedan horas. Prueba otro.</p>`) + `<div class="rd-grid">${huecos(dias[r.dia]).map(x => `<button class="rd-chip" data-hora="${x.m}" ${x.lleno ? "disabled" : ""} aria-pressed="${r.hora === x.m}">${hm(x.m)}</button>`).join("")}</div>` : "")) +
        resumen() + `<button class="rd-go" data-sig ${listoCuando() ? "" : "disabled"}>Continuar</button></div>`;
    } else if (r.paso === "perros") {
      h = top(r.perros.length > 1 ? "Tus perros" : "Tu perro", true) + `<div class="rd-paso">` +
        r.perros.map((p, k) => `<div class="rd-perro">
          <div class="rd-ph"><b>${r.perros.length > 1 ? "Perro " + (k + 1) : "¿Quién viene?"}</b>${k ? `<button class="rd-quita" data-quita="${k}" aria-label="Quitar este perro">Quitar</button>` : ""}</div>
          <label for="rd-p${k}">Su nombre</label><input id="rd-p${k}" data-perro="${k}" value="${esc(p.nombre)}" autocomplete="off">
          ${r.s.tallas ? `<label>Su tamaño</label><div class="rd-fila">${r.s.tallas.map((t, i) => `<button class="rd-chip" data-talla="${i}" data-de="${k}" aria-pressed="${p.talla === i}">${esc(t[0])} · ${eur(t[1])}</button>`).join("")}</div>` : ""}
        </div>`).join("") +
        `<button class="rd-mas" data-mas>+ Añadir otro perro</button>` +
        resumen() + `<button class="rd-go" data-sig ${listosPerros() ? "" : "disabled"}>Continuar</button></div>`;
    } else if (r.paso === "datos") {
      h = top("Tus datos", true) + `<div class="rd-paso">
        <label for="rd-n">Tu nombre</label><input id="rd-n" autocomplete="name" value="${esc(r.nombre || "")}">
        <label for="rd-t">Tu teléfono</label><input id="rd-t" type="tel" autocomplete="tel" value="${esc(r.tel || "")}">
        ${resumen()}<button class="rd-go" data-sig ${listosDatos() ? "" : "disabled"}>${B.confirma ? "Enviar solicitud" : "Confirmar reserva"}</button>
        <p class="rd-nota">${B.confirma ? `${esc(negocio)} revisa cada reserva y te confirma el precio final.<br>` : ""}Vista previa: esta reserva de muestra no se envía a nadie.</p></div>`;
    } else {
      h = `<div class="rd-ok rd-paso"><i>✓</i><h3>${B.confirma ? "¡Solicitud enviada!" : "¡Reserva confirmada!"}</h3><p style="color:var(--mut)">${esc(r.s.nombre)} para ${esc(quien())}, ${cuandoTxt()}.<br>` +
        (B.confirma ? `${esc(negocio)} la revisa, ajusta el precio si hace falta y te confirma por email.` : "Te llegaría la confirmación por email al momento.") + `</p>
        <button class="rd-go" data-otra style="max-width:280px;margin:22px auto 0">Hacer otra reserva</button><p class="rd-nota">Vista previa: no se ha enviado nada.</p></div>`;
    }
    caja.innerHTML = `<div class="rd">${h}</div>`;
  }
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  caja.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.cat) r.cat = d.cat;
    else if (d.s) { r = { cat: r.cat, s: B.servicios[+d.s], paso: "cuando" }; r.perros = [unPerro()]; }
    else if (d.talla) r.perros[+d.de].talla = +d.talla;
    else if (d.dia) { r.dia = +d.dia; r.hora = undefined; }
    else if (d.hora) r.hora = +d.hora;
    else if ("mas" in d) r.perros.push(unPerro());
    else if (d.quita) r.perros.splice(+d.quita, 1);
    else if ("atras" in d) r.paso = pasos[pasos.indexOf(r.paso) - 1];
    else if ("sig" in d) r.paso = pasos[pasos.indexOf(r.paso) + 1];
    else if ("otra" in d) r = { cat: r.cat };
    pinta();
    if ("sig" in d || d.s || "atras" in d) caja.scrollIntoView({ behavior: "smooth", block: "start" });
    if ("mas" in d) caja.querySelector(`#rd-p${r.perros.length - 1}`)?.focus();
  });
  // Escribir no repinta (se perdería el foco): solo guarda y enciende el botón
  caja.addEventListener("input", e => {
    const t = e.target, go = caja.querySelector("[data-sig]");
    if (t.id === "rd-n") r.nombre = t.value.trim();
    if (t.id === "rd-t") r.tel = t.value.trim();
    if (t.dataset.perro) r.perros[+t.dataset.perro].nombre = t.value.trim();
    if (go && r.paso === "perros") go.disabled = !listosPerros();
    if (go && r.paso === "datos") go.disabled = !listosDatos();
  });
  caja.addEventListener("change", e => {
    if (e.target.id === "rd-in") r.entra = e.target.value;
    if (e.target.id === "rd-out") r.sale = e.target.value;
    if (e.target.id === "rd-in" || e.target.id === "rd-out") {
      r.noches = r.entra && r.sale ? Math.round((new Date(r.sale) - new Date(r.entra)) / 864e5) : 0;
      pinta();
    }
  });
  pinta();
})();
