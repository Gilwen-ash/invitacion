/*
  CONFIGURACIÓN DE LA BODA
  1. Edita WEDDING con los datos generales.
  2. Los invitados se leen desde enlaces_invitados.csv:
     columnas Invitado, Cupos e Identificador.
  3. Comparte el enlace agregando ?invitado=IDENTIFICADOR al final de la URL.
*/

const WEDDING = {
  formUrl: "https://forms.gle/1KuXckAdfvtaMYXC9", // Pega aquí el enlace de tu cuestionario de Google
  dateISO: "2027-01-23T15:30",
  dateText: "23 DE ENERO DE 2027",
  timeText: "3:30 P. M.",
  ceremony: {
    name: "Parroquia Nuestra Señora del Perpetuo Socorro",
    address: "Calarcá, Quindío",
    time: "3:30 p. m.",
    map: "https://www.google.com/maps/search/?api=1&query=Parroquia+Nuestra+Se%C3%B1ora+del+Perpetuo+Socorro+Calarc%C3%A1+Quind%C3%ADo"
  },
  reception: {
    name: "Granja Avícola Tukumay",
    address: "Vía al Valle Km 5 / corredor Calarcá–Caicedonia (RN40), Calarcá, Quindío",
    time: "6:30 p. m.",
    map: "https://www.google.com/maps/search/?api=1&query=Granja+Avicola+Tukumay+Calarc%C3%A1+Quind%C3%ADo"
  },
  dressCode: "Formal / Elegante",
  dressNote: "El blanco y el lila estarán reservados para esta ocasión especial. Les invitamos a elegir otros colores para acompañarnos en este día.",
  whatsapp: "573136938483" // WhatsApp con indicativo, solo números
};

/*
  INVITADOS (contenido de enlaces_invitados.csv)
  Los datos se insertan en el HTML directamente desde script.js, sin fetch.
  Para actualizar invitados, reemplaza el contenido de GUESTS_CSV con el CSV.
  Columnas esperadas: Invitado, Cupos, Identificador, Enlace.
  El identificador se escribe sin espacios ni tildes y se busca con
  ?invitado=IDENTIFICADOR en la URL.
*/
const GUESTS_CSV = `Invitado,Cupos,Identificador,Enlace (reemplazar dominio Netlify)
Aracelly Molano,4,aracelly-molano,https://TU-SITIO.netlify.app/?invitado=aracelly-molano
Kelly Trujillo,5,kelly-trujillo,https://TU-SITIO.netlify.app/?invitado=kelly-trujillo
Janeth Molano,4,janeth-molano,https://TU-SITIO.netlify.app/?invitado=janeth-molano
Melco Medina,3,melco-medina,https://TU-SITIO.netlify.app/?invitado=melco-medina
Juan Daniel Zamora,4,juan-daniel-zamora,https://TU-SITIO.netlify.app/?invitado=juan-daniel-zamora
Leoncio Medina,5,leoncio-medina,https://TU-SITIO.netlify.app/?invitado=leoncio-medina
Lorena Medina,5,lorena-medina,https://TU-SITIO.netlify.app/?invitado=lorena-medina
Maritza Medina,2,maritza-medina,https://TU-SITIO.netlify.app/?invitado=maritza-medina
William Medina,4,william-medina,https://TU-SITIO.netlify.app/?invitado=william-medina
Lila Medina,2,lila-medina,https://TU-SITIO.netlify.app/?invitado=lila-medina
Deicy Perez,2,deicy-perez,https://TU-SITIO.netlify.app/?invitado=deicy-perez
Yuli Perez,4,yuli-perez,https://TU-SITIO.netlify.app/?invitado=yuli-perez
Gina Perez,2,gina-perez,https://TU-SITIO.netlify.app/?invitado=gina-perez
Mary Molano,3,mary-molano,https://TU-SITIO.netlify.app/?invitado=mary-molano
Adriana Trujillo,2,adriana-trujillo,https://TU-SITIO.netlify.app/?invitado=adriana-trujillo
Liria Osorio,5,liria-osorio,https://TU-SITIO.netlify.app/?invitado=liria-osorio
Jorge Ruiz,4,jorge-ruiz,https://TU-SITIO.netlify.app/?invitado=jorge-ruiz
Jaiver Trujillo,3,jaiver-trujillo,https://TU-SITIO.netlify.app/?invitado=jaiver-trujillo
Fredy Martinez,2,fredy-martinez,https://TU-SITIO.netlify.app/?invitado=fredy-martinez
Ricardo Castillo,2,ricardo-castillo,https://TU-SITIO.netlify.app/?invitado=ricardo-castillo
Jhony Pelaez,2,jhony-pelaez,https://TU-SITIO.netlify.app/?invitado=jhony-pelaez
Juan David Pelaez,2,juan-david-pelaez,https://TU-SITIO.netlify.app/?invitado=juan-david-pelaez
Carlos Cardenas,2,carlos-cardenas,https://TU-SITIO.netlify.app/?invitado=carlos-cardenas
Ana Victoria Cardozo,2,ana-victoria-cardozo,https://TU-SITIO.netlify.app/?invitado=ana-victoria-cardozo
Conrado Martinez,3,conrado-martinez,https://TU-SITIO.netlify.app/?invitado=conrado-martinez
Olga Tole,2,olga-tole,https://TU-SITIO.netlify.app/?invitado=olga-tole
Jhon Giraldo,3,jhon-giraldo,https://TU-SITIO.netlify.app/?invitado=jhon-giraldo
Lina Giraldo,3,lina-giraldo,https://TU-SITIO.netlify.app/?invitado=lina-giraldo
Jhon Rodriguez,3,jhon-rodriguez,https://TU-SITIO.netlify.app/?invitado=jhon-rodriguez
Pablo,3,pablo,https://TU-SITIO.netlify.app/?invitado=pablo
Denis y Familia,5,denis-y-familia,https://TU-SITIO.netlify.app/?invitado=denis-y-familia
Andres Romero,2,andres-romero,https://TU-SITIO.netlify.app/?invitado=andres-romero
Antonio Castrillon,4,antonio-castrillon,https://TU-SITIO.netlify.app/?invitado=antonio-castrillon
Beatriz Sanchez,1,beatriz-sanchez,https://TU-SITIO.netlify.app/?invitado=beatriz-sanchez
Martha Sanchez,1,martha-sanchez,https://TU-SITIO.netlify.app/?invitado=martha-sanchez
Breiner,2,breiner,https://TU-SITIO.netlify.app/?invitado=breiner
Blanca Luz Sanchez,2,blanca-luz-sanchez,https://TU-SITIO.netlify.app/?invitado=blanca-luz-sanchez
Marinela Osorio,2,marinela-osorio,https://TU-SITIO.netlify.app/?invitado=marinela-osorio
Natalia Grisales,2,natalia-grisales,https://TU-SITIO.netlify.app/?invitado=natalia-grisales
Rosita Osorio,2,rosita-osorio,https://TU-SITIO.netlify.app/?invitado=rosita-osorio
Yuldor Osorio,2,yuldor-osorio,https://TU-SITIO.netlify.app/?invitado=yuldor-osorio
Luz Mary,4,luz-mary,https://TU-SITIO.netlify.app/?invitado=luz-mary
Marina Sanchez,5,marina-sanchez,https://TU-SITIO.netlify.app/?invitado=marina-sanchez
Sharon Ospina,2,sharon-ospina,https://TU-SITIO.netlify.app/?invitado=sharon-ospina
Diana T.,2,diana-t,https://TU-SITIO.netlify.app/?invitado=diana-t
Aicardo Montes,2,aicardo-montes,https://TU-SITIO.netlify.app/?invitado=aicardo-montes
Rosita Cortes,3,rosita-cortes,https://TU-SITIO.netlify.app/?invitado=rosita-cortes
Olga Lopez,2,olga-lopez,https://TU-SITIO.netlify.app/?invitado=olga-lopez
Nelsy Celis,3,nelsy-celis,https://TU-SITIO.netlify.app/?invitado=nelsy-celis
Maria Teresa Rojas,2,maria-teresa-rojas,https://TU-SITIO.netlify.app/?invitado=maria-teresa-rojas
Paula Andrea Vergara,4,paula-andrea-vergara,https://TU-SITIO.netlify.app/?invitado=paula-andrea-vergara
Olga Lucia Lopez,2,olga-lucia-lopez,https://TU-SITIO.netlify.app/?invitado=olga-lucia-lopez
Mayra Muñoz,2,mayra-munoz,https://TU-SITIO.netlify.app/?invitado=mayra-munoz
Claudia,2,claudia,https://TU-SITIO.netlify.app/?invitado=claudia
Sheryl Gutierrez,2,sheryl-gutierrez,https://TU-SITIO.netlify.app/?invitado=sheryl-gutierrez
Xiomara Sanchez,4,xiomara-sanchez,https://TU-SITIO.netlify.app/?invitado=xiomara-sanchez`;
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(window.location.search);
const normalizeKey = (value) => String(value || "")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .trim()
  .toLowerCase();
const guestId = normalizeKey(params.get("invitado"));
const DEFAULT_GUEST = { name: "", seats: 2 };
let guests = {};
let currentGuest = DEFAULT_GUEST;

function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const source = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (inQuotes) {
      if (char === '"') {
        if (source[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((value) => value.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (field !== "" || row.length) {
    row.push(field);
    if (row.some((value) => value.trim() !== "")) rows.push(row);
  }
  return rows;
}

function parseGuestsCSV(text) {
  const rows = parseCSV(text);
  if (rows.length < 2) return {};

  const headers = rows[0].map(normalizeKey);
  const nameIndex = Math.max(0, headers.indexOf("invitado"));
  const seatsIndex = Math.max(0, headers.indexOf("cupos"));
  const idIndex = Math.max(0, headers.indexOf("identificador"));
  const result = {};

  rows.slice(1).forEach((row) => {
    const id = normalizeKey(row[idIndex]);
    if (!id) return;
    const seats = parseInt(String(row[seatsIndex] || "").trim(), 10);
    result[id] = {
      name: String(row[nameIndex] || "").trim(),
      seats: Math.max(1, Number.isFinite(seats) ? seats : 1)
    };
  });

  return result;
}

function loadGuests() {
  guests = parseGuestsCSV(GUESTS_CSV);
  applyGuest();
}

function setText(id, value) {
  const element = $(id);
  if (element) element.textContent = value;
}

function setMap(id, url) {
  const link = $(id);
  if (!link) return;
  if (url && /^https:\/\/(www\.)?(google\.com\/maps|maps\.app\.goo\.gl)/i.test(url)) {
    link.href = url;
  } else {
    link.href = "#";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Agrega el enlace de Google Maps en script.js para habilitar esta ubicación.");
    });
  }
}

function renderGuest() {
  const seats = Math.max(1, Number(currentGuest.seats) || 1);
  setText("coverSeats", seats);
  setText("seatsText", `${seats} ${seats === 1 ? "persona" : "personas"}`);

  if (currentGuest.name) {
    setText("coverGuestName", currentGuest.name.toUpperCase());
    setText("guestGreeting", `Una invitación especial para ${currentGuest.name}`);
  } else {
    setText("coverGuestName", "");
    setText("guestGreeting", "");
  }
}

function applyGuest() {
  currentGuest = (guestId && guests[guestId]) || DEFAULT_GUEST;
  renderGuest();
}

function populateInvitation() {
  setText("weddingDateText", WEDDING.dateText);
  setText("weddingTimeText", WEDDING.timeText);
  setText("ceremonyName", WEDDING.ceremony.name);
  setText("ceremonyAddress", WEDDING.ceremony.address);
  setText("ceremonyTime", WEDDING.ceremony.time);
  setText("receptionName", WEDDING.reception.name);
  setText("receptionAddress", WEDDING.reception.address);
  setText("receptionTime", WEDDING.reception.time);
  setText("dressCode", WEDDING.dressCode);
  setText("dressNote", WEDDING.dressNote);
  setMap("ceremonyMap", WEDDING.ceremony.map);
  setMap("receptionMap", WEDDING.reception.map);

  if (WEDDING.dateISO) {
    const date = new Date(WEDDING.dateISO);
    if (!Number.isNaN(date.getTime())) {
      const formatted = new Intl.DateTimeFormat("es-CO", {
        day: "numeric", month: "long", year: "numeric"
      }).format(date);
      setText("weddingDateText", formatted.toUpperCase());
      updateCountdown(date);
    }
  }
}

function updateCountdown(date) {
  const diff = date - new Date();
  if (diff <= 0) {
    setText("countdown", "¡Hoy celebramos nuestro amor!");
    return;
  }
  setText("countdown", `FALTAN ${Math.ceil(diff / 86400000)} DÍAS PARA NUESTRO GRAN DÍA`);
}

$("openInvitation").addEventListener("click", () => {
  $("portada").classList.add("open");
  window.setTimeout(() => $("portada").classList.add("opened"), 650);
});

$("rsvpForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (guestId && !guests[guestId]) {
    alert("No encontramos esta invitación. Verifica el enlace que recibiste.");
    return;
  }

  if (!/^57\d{10}$/.test(WEDDING.whatsapp)) {
    alert("Revisa el número de WhatsApp en script.js (57 + 10 dígitos).");
    return;
  }

  const body = [
    "¡Hola! Quiero confirmar mi asistencia a la boda de Leidy y César.",
    `Nombre: ${currentGuest.name}`,
    "Número de asistentes: "
  ].join("\n");

  window.open(
    `https://wa.me/${WEDDING.whatsapp}?text=${encodeURIComponent(body)}`,
    "_blank",
    "noopener"
  );
});

populateInvitation();
loadGuests();

$("formButton").addEventListener("click", () => {
  if (!/^https:\/\/(docs\.google\.com\/forms|forms\.gle)\//.test(WEDDING.formUrl)) {
    alert("Falta pegar el enlace del cuestionario de Google en script.js (formUrl).");
    return;
  }
  window.open(WEDDING.formUrl, "_blank", "noopener");
});
