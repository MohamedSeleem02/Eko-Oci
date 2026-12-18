document.documentElement.classList.add("js");
var MAIL = "opgekooci@gmail.com"; /* orders and messages are emailed here */
var IMG = {
  tata: "images/tata.webp",
  side: "images/side.webp",
  nad: "images/nad.webp",
  mag: "images/mag.webp",
  b450: "images/b450.webp",
  b900: "images/b900.webp",
  cv: "images/cv.webp",
  l450: "images/l450.webp",
  l900: "images/l900.webp",
  vr: "images/vr.webp",
  oil: "images/oil.webp",
  frames: "images/frames.webp",
  pcele2: "images/pcele2.webp",
  pcele: "images/pcele.webp",
  sve: "images/sve.webp",
  d22: "images/d22.webp",
  d25: "images/d25.webp",
  an: "images/an.webp",
};
var T = {
  hr: {
    nHome: "Početna",
    nProd: "Proizvodi",
    nStory: "Naša priča",
    nContact: "Kontakt",
    h1a: "Med i maslinovo ulje",
    h1b: "sa našeg obiteljskog gospodarstva",
    heroP:
      "Obiteljsko poljoprivredno gospodarstvo iz Bratuša. Med i ekološko ekstra djevičansko maslinovo ulje.",
    cta1: "Više o nama",
    cta2: "Pogledaj proizvode",
    pT1: "S naše zemlje",
    pT2: "na vaš stol",
    pSub: "Svaki proizvod izrađen je s pažnjom, prateći generacije obiteljske tradicije i ekološki prihvatljive prakse.",
    fAll: "Svi proizvodi",
    fHoney: "Med",
    fOil: "Maslinovo ulje",
    add: "Dodaj u košaricu",
    ok1: "Dodano",
    b: {
      b: "Bagremov med",
      l: "Lipin med",
      cv: "Dalmatinski cvjetni med",
      vr: "Med od vrijesa",
      o: "Ekstra djevičansko maslinovo ulje",
    },
    big: " – velika tegla",
    oilD: "Eko maslinovo ulje",
    sEb: "Naša priča",
    sT1: "Obiteljska tradicija,",
    sT2: "ukorijenjena u prirodi",
    sP1: "Mi smo obitelj koja s ljubavlju proizvodi domaći med i eko maslinovo ulje. Svaki korak u procesu proizvodnje radimo zajedno, od uzgoja pčela i berbe maslina, do punjenja i pakiranja gotovih proizvoda.",
    sP2: "Svaka tegla meda i boca maslinovog ulja nosi esenciju naše zemlje: sunčane livade, stare masline i pažljive ruke naše obitelji. Vjerujemo u rad s prirodom, a ne protiv nje.",
    v1t: "Obiteljski posao",
    v1d: "Sve radimo zajedno, od početka do kraja",
    v2t: "Prirodni proces",
    v2d: "Bez kemikalija, bez prečaca, samo čista priroda",
    v3t: "Male serije",
    v3d: "Ručna izrada u ograničenim količinama za kvalitetu",
    v4t: "EKO certifikat",
    v4d: "Službeno certificirani ekološki proizvodi",
    gEb: "Galerija",
    gT1: "Naši",
    gT2: "trenuci",
    aEb: "Priznanja i nagrade",
    aT1: "Nagrađivana",
    aT2: "kvaliteta",
    gold: "Zlato",
    a1t: "Zlatna medalja - Bagremov med",
    a1d: "Međunarodni pčelarski sajam Dalmatina 2022",
    a2t: "Zlatna medalja - Lipov med",
    a2d: "XV. međunarodni pčelarski sajam Dalmatina 2025",
    a3t: "Certifikat kvalitete - Lipov med",
    a3d: "Senzorsko ocjenjivanje meda Dalmatina 2025",
    a3p: "Agronomski fakultet Zagreb",
    cEb: "Kontaktirajte nas",
    cT1: "Rado ćemo",
    cT2: "vas čuti",
    visit: "Posjetite nas",
    maps: "Otvori u Google Mapsu →",
    call: "Nazovite nas",
    write: "Pišite nam",
    hours: "Posjeti gospodarstvu",
    hoursD: "Svaki dan",
    fT: "Pošaljite nam poruku",
    lName: "Vaše ime",
    lMail: "E-mail adresa",
    lMsg: "Vaša poruka",
    send: "Pošalji poruku",
    phName: "Ivan Horvat",
    phMail: "ivan@primjer.hr",
    phMsg: "Zanima me narudžba vaših proizvoda...",
    ok: "Otvaramo vašu e-poštu da dovršite slanje.",
    rights: "© 2026 Eko-Oči. Sva prava pridržana.",
  },
  en: {
    nHome: "Home",
    nProd: "Products",
    nStory: "Our story",
    nContact: "Contact",
    h1a: "Honey and olive oil",
    h1b: "from our family farm",
    heroP: "A family farm from Bratuš. Honey and organic extra virgin olive oil.",
    cta1: "More about us",
    cta2: "See our products",
    pT1: "From our land",
    pT2: "to your table",
    pSub: "Every product is made with care, following generations of family tradition and eco-friendly practice.",
    fAll: "All products",
    fHoney: "Honey",
    fOil: "Olive oil",
    add: "Add to cart",
    ok1: "Added",
    b: {
      b: "Acacia honey",
      l: "Linden honey",
      cv: "Dalmatian wildflower honey",
      vr: "Heather honey",
      o: "Extra virgin olive oil",
    },
    big: " – large jar",
    oilD: "Organic olive oil",
    sEb: "Our story",
    sT1: "Family tradition,",
    sT2: "rooted in nature",
    sP1: "We are a family that lovingly makes homemade honey and organic olive oil. We do every step of production together, from raising bees and picking olives to filling and packing the finished products.",
    sP2: "Every jar of honey and bottle of olive oil carries the essence of our land: sunny meadows, old olive trees and the careful hands of our family. We believe in working with nature, not against it.",
    v1t: "Family business",
    v1d: "We do everything together, start to finish",
    v2t: "Natural process",
    v2d: "No chemicals, no shortcuts, just pure nature",
    v3t: "Small batches",
    v3d: "Handmade in limited quantities for quality",
    v4t: "ORGANIC certified",
    v4d: "Officially certified organic products",
    gEb: "Gallery",
    gT1: "Our",
    gT2: "moments",
    aEb: "Recognition and awards",
    aT1: "Award-winning",
    aT2: "quality",
    gold: "Gold",
    a1t: "Gold medal - Acacia honey",
    a1d: "International beekeeping fair Dalmatina 2022",
    a2t: "Gold medal - Linden honey",
    a2d: "15th international beekeeping fair Dalmatina 2025",
    a3t: "Quality certificate - Linden honey",
    a3d: "Honey sensory evaluation Dalmatina 2025",
    a3p: "Faculty of Agriculture Zagreb",
    cEb: "Get in touch",
    cT1: "We’d love to",
    cT2: "hear from you",
    visit: "Visit us",
    maps: "Open in Google Maps →",
    call: "Call us",
    write: "Write to us",
    hours: "Farm visits",
    hoursD: "Every day",
    fT: "Send us a message",
    lName: "Your name",
    lMail: "Email address",
    lMsg: "Your message",
    send: "Send message",
    phName: "John Smith",
    phMail: "john@example.com",
    phMsg: "I’m interested in ordering your products...",
    ok: "Opening your email app to finish sending.",
    rights: "© 2026 Eko-Oči. All rights reserved.",
  },
};
Object.assign(T.hr, {
  cartT: "Košarica",
  cartEmpty: "Košarica je prazna.",
  sub: "Međuzbroj",
  toCo: "Nastavi na narudžbu",
  back: "← Natrag na proizvode",
  coT: "Narudžba",
  coSub:
    "Ispunite podatke za dostavu. Plaćanje je pouzećem, gotovinom pri preuzimanju. Javit ćemo vam se radi potvrde narudžbe.",
  cod: "Plaćanje pouzećem (gotovinom pri preuzimanju)",
  cName: "Ime i prezime",
  cMail: "E-mail adresa",
  cTel: "Telefon",
  cAddr: "Adresa",
  cZip: "Poštanski broj",
  cCity: "Grad",
  cNote: "Napomena (nije obavezno)",
  place: "Pošalji narudžbu",
  sending: "Šaljemo...",
  sumT: "Vaša narudžba",
  total: "Ukupno",
  doneT: "Hvala na narudžbi!",
  doneP: "Primili smo vašu narudžbu i javit ćemo vam se uskoro na e-mail ili telefon.",
  doneB: "Natrag na početnu",
  err: "Slanje nije uspjelo. Pokušajte ponovno ili pošaljite e-poštom:",
  errL: "otvori e-poštu",
  emptyCo: "Dodajte proizvode u košaricu prije narudžbe.",
  msgOk: "Poruka je poslana. Hvala!",
});
Object.assign(T.en, {
  cartT: "Cart",
  cartEmpty: "Your cart is empty.",
  sub: "Subtotal",
  toCo: "Continue to order",
  back: "← Back to products",
  coT: "Order",
  coSub:
    "Fill in your delivery details. Payment is cash on delivery. We will contact you to confirm your order.",
  cod: "Cash on delivery",
  cName: "Full name",
  cMail: "Email address",
  cTel: "Phone",
  cAddr: "Address",
  cZip: "Postal code",
  cCity: "City",
  cNote: "Note (optional)",
  place: "Send order",
  sending: "Sending...",
  sumT: "Your order",
  total: "Total",
  doneT: "Thank you for your order!",
  doneP: "We have received your order and will contact you soon by email or phone.",
  doneB: "Back to home",
  err: "Sending failed. Please try again or send by email:",
  errL: "open email",
  emptyCo: "Add products to your cart before ordering.",
  msgOk: "Message sent. Thank you!",
});
Object.assign(T.hr, {
  alts: {
    tata: "Pčelar pregledava košnice na livadi",
    side: "Red šarenih košnica",
    nad: "Košnice ispod nadstrešnice",
    mag: "Košnice na brdu s planinama u pozadini",
    frames: "Saće s medom na okvirima",
    pcele: "Pčele na saću",
    pcele2: "Pčelar drži okvir s pčelama",
    sve: "Naši proizvodi: med i maslinovo ulje",
    b450: "Bagremov med, tegla 450 g",
    l450: "Lipin med, tegla 450 g",
    cv: "Dalmatinski cvjetni med, tegla 450 g",
    d22: "Diploma: zlato za bagremov med, Dalmatina 2022.",
    d25: "Diploma: zlato za lipov med, Dalmatina 2025.",
    an: "Certifikat Agronomskog fakulteta o analizi lipovog meda, 2025.",
  },
});
Object.assign(T.en, {
  alts: {
    tata: "Beekeeper checking hives in a meadow",
    side: "A row of colourful beehives",
    nad: "Beehives under a roof overhang",
    mag: "Beehives on a hillside with mountains behind",
    frames: "Honeycomb frames full of honey",
    pcele: "Bees on a honeycomb",
    pcele2: "Beekeeper holding a frame of bees",
    sve: "Our products: honey and olive oil",
    b450: "Acacia honey, 450 g jar",
    l450: "Linden honey, 450 g jar",
    cv: "Dalmatian wildflower honey, 450 g jar",
    d22: "Diploma: gold for acacia honey, Dalmatina 2022",
    d25: "Diploma: gold for linden honey, Dalmatina 2025",
    an: "Faculty of Agriculture certificate: linden honey analysis, 2025",
  },
});
var P = [
  ["b", "honey", "450g", 8, "b450"],
  ["l", "honey", "450g", 8, "l450"],
  ["b", "honey", "900g", 15, "b900", 1],
  ["l", "honey", "900g", 15, "l900", 1],
  ["cv", "honey", "450g", 10, "cv"],
  ["vr", "honey", "330g", 10, "vr", 0, "center 68%"],
  ["o", "oil", "0,25 L", 8, "oil", 0, "center 50%"],
  ["o", "oil", "0,5 L", 15, "oil", 0, "center 50%"],
];
var lang = "hr",
  flt = "all";
try {
  var s = localStorage.getItem("eo-lang");
  if (s && T[s]) lang = s;
} catch (e) {}
var jar =
  '<svg viewBox="0 0 60 80" aria-hidden="true"><rect x="12" y="6" width="36" height="12" rx="3" fill="#2b2118"/><rect x="8" y="18" width="44" height="58" rx="10" fill="#e9b341"/><rect x="14" y="34" width="32" height="24" rx="3" fill="#f7efe0"/></svg>';
var bot =
  '<svg viewBox="0 0 60 80" aria-hidden="true"><rect x="24" y="2" width="12" height="12" rx="2" fill="#2b2118"/><path d="M24 14h12l8 18v42a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V32z" fill="#2f4a1d"/><rect x="19" y="38" width="22" height="24" rx="2" fill="#a9d36b"/></svg>';
var CART = '<svg class="ic"><use href="#cart"/></svg>';
var CHECK = '<svg class="ic" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';
var cart = {};
try {
  cart = JSON.parse(localStorage.getItem("eo-cart")) || {};
} catch (e) {}
Object.keys(cart).forEach(function (k) {
  if (!P[k] || !(cart[k] > 0)) delete cart[k];
});
function save() {
  try {
    localStorage.setItem("eo-cart", JSON.stringify(cart));
  } catch (e) {}
}
function count() {
  return Object.keys(cart).reduce(function (s, k) {
    return s + cart[k];
  }, 0);
}
function total() {
  return Object.keys(cart).reduce(function (s, k) {
    return s + cart[k] * P[k][3];
  }, 0);
}
function money(n) {
  return "€" + n.toFixed(2);
}
function ptitle(p, l) {
  var t = T[l];
  return p[1] === "oil"
    ? t.b.o + " " + (l === "en" ? p[2].replace(",", ".") : p[2])
    : t.b[p[0]] + " " + p[2];
}
function rows() {
  return Object.keys(cart)
    .map(function (k) {
      var p = P[k],
        q = cart[k];
      return (
        '<div class="ci"><div><b>' +
        ptitle(p, lang) +
        "</b><span>" +
        money(p[3]) +
        '</span><div class="qt"><button type="button" data-q="' +
        k +
        '|-1" aria-label="-">−</button><i>' +
        q +
        '</i><button type="button" data-q="' +
        k +
        '|1" aria-label="+">+</button></div></div><strong>' +
        money(p[3] * q) +
        "</strong></div>"
      );
    })
    .join("");
}
function drawCart(pop) {
  var n = count(),
    t = T[lang],
    cc = document.getElementById("cc");
  cc.textContent = n;
  if (pop) {
    var c = cc.parentNode;
    c.classList.remove("pop");
    void c.offsetWidth;
    c.classList.add("pop");
  }
  document.getElementById("dl").innerHTML = n
    ? rows()
    : '<p class="em">' + t.cartEmpty + "</p>";
  document.getElementById("df").innerHTML = n
    ? '<div class="tt"><span>' +
      t.sub +
      "</span><b>" +
      money(total()) +
      '</b></div><a class="btn" href="#checkout" data-close>' +
      t.toCo +
      "</a>"
    : "";
  document.getElementById("sum").innerHTML = n
    ? "<h3>" +
      t.sumT +
      "</h3>" +
      rows() +
      '<div class="tt" style="padding-top:16px"><span>' +
      t.total +
      "</span><b>" +
      money(total()) +
      '</b></div><p class="em" style="padding:10px 0 0">' +
      t.cod +
      "</p>"
    : '<p class="em">' + t.emptyCo + "</p>";
}
function add(a) {
  var k = a.dataset.add;
  cart[k] = Math.min(99, (cart[k] || 0) + 1);
  save();
  drawCart(1);
  a.classList.add("ok");
  a.innerHTML = CHECK + T[lang].ok1;
  clearTimeout(a._t);
  a._t = setTimeout(function () {
    a.classList.remove("ok");
    a.innerHTML = CART + T[lang].add;
  }, 1400);
}
var lastF = null;
function lock(on, el) {
  ["header", "main", "footer"].forEach(function (s) {
    var n = document.querySelector(s);
    if (on) n.setAttribute("inert", "");
    else n.removeAttribute("inert");
  });
  if (on) {
    lastF = document.activeElement;
    setTimeout(function () {
      el.focus();
    }, 80);
  } else if (lastF) {
    lastF.focus();
    lastF = null;
  }
}
function dr(on) {
  document.body.classList.toggle("dr", on);
  document.documentElement.classList.toggle("lb", on);
  lock(on, document.getElementById("dx"));
  document.getElementById("drawer").setAttribute("aria-hidden", !on);
}
function send(o, ok, fail) {
  fetch("https://formsubmit.co/ajax/" + MAIL, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(o),
  })
    .then(function (r) {
      return r.json().catch(function () {
        return { message: "HTTP " + r.status };
      });
    })
    .then(function (j) {
      if (j && (j.success === true || j.success === "true")) ok();
      else {
        console.error("FormSubmit:", j);
        fail((j && j.message) || "");
      }
    })
    .catch(function (x) {
      console.error(x);
      fail(String((x && x.message) || x));
    });
}
function showErr(m, o, txt, why) {
  m.innerHTML =
    T[lang].err + ' <a href="' + mailto(o, txt) + '">' + T[lang].errL + "</a>";
  if (why) {
    var s = document.createElement("small");
    s.style.display = "block";
    s.style.marginTop = "6px";
    s.textContent = why;
    m.appendChild(s);
  }
}
function mailto(o, body) {
  return (
    "mailto:" +
    MAIL +
    "?subject=" +
    encodeURIComponent(o._subject) +
    "&body=" +
    encodeURIComponent(body)
  );
}
function route() {
  var on = location.hash === "#checkout",
    d = document.getElementById("done"),
    c = document.getElementById("cog");
  document.body.classList.toggle("co-on", on);
  if (on) {
    scrollTo(0, 0);
    dr(false);
  } else {
    d.hidden = true;
    c.hidden = false;
    var h = location.hash.slice(1),
      el = h && document.getElementById(h);
    if (el) el.scrollIntoView();
  }
}
addEventListener("hashchange", route);
function render(nov) {
  var t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(function (el) {
    el.textContent = t[el.dataset.i];
  });
  document.querySelectorAll("[data-ph]").forEach(function (el) {
    el.placeholder = t[el.dataset.ph];
  });
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.setAttribute("aria-pressed", b.dataset.l === lang);
  });
  document.querySelectorAll(".fl button").forEach(function (b) {
    b.setAttribute("aria-pressed", b.dataset.f === flt);
  });
  document.getElementById("grid").innerHTML = P.map(function (p, i) {
    return { p: p, i: i };
  })
    .filter(function (o) {
      return flt === "all" || o.p[1] === flt;
    })
    .map(function (o) {
      var p = o.p;
      var oil = p[1] === "oil",
        title = oil
          ? t.b.o + " " + (lang === "en" ? p[2].replace(",", ".") : p[2])
          : t.b[p[0]] + (p[5] ? t.big : ""),
        desc = oil ? t.oilD : t.b[p[0]] + " - " + p[2];
      var pic = p[4]
        ? '<div class="pic"><img loading="lazy" decoding="async" src="' +
          IMG[p[4]] +
          '" style="object-position:' +
          (p[6] || "center 55%") +
          '" alt="' +
          title +
          '">'
        : '<div class="pic ph' + (oil ? " oil" : "") + '">' + (oil ? bot : jar);
      return (
        '<article class="card">' +
        pic +
        '<span class="eko"><svg class="ic"><use href="#leaf"/></svg>EKO</span></div><div class="cb"><span class="tag">' +
        (oil ? t.fOil : t.fHoney) +
        "</span><h3>" +
        title +
        "</h3><p>" +
        desc +
        '</p><div class="buy"><span class="price">€' +
        p[3] +
        '.00</span><button class="btn" data-add="' +
        o.i +
        '"><svg class="ic"><use href="#cart"/></svg>' +
        t.add +
        "</button></div></div></article>"
      );
    })
    .join("");
  document.querySelectorAll("#grid .card").forEach(function (c, i) {
    c.classList.add("rv");
    c.style.setProperty("--d", (i % 3) * 90 + "ms");
    if (nov) c.classList.add("in", "nov");
    else reveal(c);
  });
  drawCart();
  alts();
}
function alts() {
  document.querySelectorAll("[data-img]").forEach(function (el) {
    el.alt = T[lang].alts[el.dataset.img] || "";
  });
}
document.querySelectorAll("[data-img]").forEach(function (el) {
  el.loading = "lazy";
  el.decoding = "async";
  el.src = IMG[el.dataset.img];
});
document.addEventListener("click", function (e) {
  var l = e.target.closest("[data-l]");
  if (l) {
    if (l.dataset.l === lang) return;
    lang = l.dataset.l;
    try {
      localStorage.setItem("eo-lang", lang);
    } catch (x) {}
    document.body.classList.add("sw");
    setTimeout(function () {
      render(1);
      document.body.classList.remove("sw");
    }, 170);
    return;
  }
  var f = e.target.closest("[data-f]");
  if (f) {
    if (f.dataset.f === flt) return;
    flt = f.dataset.f;
    var gr = document.getElementById("grid");
    gr.classList.add("out");
    document.querySelectorAll(".fl button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.f === flt);
    });
    setTimeout(function () {
      render();
      gr.classList.remove("out");
    }, 260);
    return;
  }
  var q = e.target.closest("[data-q]");
  if (q) {
    var s = q.dataset.q.split("|"),
      k = s[0];
    cart[k] = Math.min(99, (cart[k] || 0) + Number(s[1]));
    if (cart[k] <= 0) delete cart[k];
    save();
    drawCart();
    return;
  }
  if (e.target.closest("#mb")) {
    var o2 = hd.classList.toggle("mo");
    document.getElementById("mb").setAttribute("aria-expanded", o2);
    return;
  }
  if (e.target.closest("header nav a")) hd.classList.remove("mo");
  if (e.target.closest("#cartBtn")) {
    dr(true);
    return;
  }
  if (e.target.closest("#scrim,#dx,[data-close]")) dr(false);
  var a = e.target.closest("[data-add]");
  if (a) {
    add(a);
    return;
  }
  var z = e.target.closest("[data-lb]"),
    bx = document.getElementById("lbx");
  if (z) {
    bx.querySelector("img").src = z.src;
    bx.querySelector("img").alt = z.alt;
    bx.scrollTop = 0;
    bx.classList.add("on");
    document.documentElement.classList.add("lb");
    lock(true, document.getElementById("lx"));
  } else if (e.target === bx || e.target.closest("#lx")) {
    bx.classList.remove("on");
    document.documentElement.classList.remove("lb");
    lock(false);
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    document.getElementById("lbx").classList.remove("on");
    document.documentElement.classList.remove("lb");
    dr(false);
  }
});
document.getElementById("f").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = this,
    b = f.querySelector(".btn"),
    m = document.getElementById("ok"),
    o = {
      _subject: "Nova poruka – Eko-Oči",
      _template: "table",
      _captcha: "false",
      _honey: f.elements._honey.value,
      Ime: document.getElementById("n").value,
      email: document.getElementById("e").value,
      Poruka: document.getElementById("m").value,
    };
  b.disabled = true;
  m.textContent = "";
  send(
    o,
    function () {
      f.reset();
      b.disabled = false;
      m.textContent = T[lang].msgOk;
    },
    function (why) {
      b.disabled = false;
      showErr(m, o, o["Poruka"] + "\n\n" + o["Ime"], why);
    },
  );
});
document.getElementById("of").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!count()) return;
  var f = this,
    b = f.querySelector(".btn"),
    m = document.getElementById("ook"),
    v = function (n) {
      return f.elements[n].value.trim();
    };
  var lines = Object.keys(cart)
    .map(function (k) {
      return cart[k] + " × " + ptitle(P[k], "hr") + " – " + money(P[k][3] * cart[k]);
    })
    .join("\n");
  var o = {
    _subject: "Nova narudžba – Eko-Oči",
    _template: "table",
    _captcha: "false",
    _honey: f.elements._honey.value,
    "Ime i prezime": v("name"),
    email: v("email"),
    Telefon: v("tel"),
    Adresa: v("addr"),
    "Poštanski broj": v("zip"),
    Grad: v("city"),
    Napomena: v("note"),
    Narudžba: lines,
    Ukupno: money(total()),
    Plaćanje: "Pouzećem (gotovina pri preuzimanju)",
    "Jezik kupca": lang,
  };
  b.disabled = true;
  b.textContent = T[lang].sending;
  m.textContent = "";
  send(
    o,
    function () {
      cart = {};
      save();
      drawCart();
      f.reset();
      b.disabled = false;
      b.textContent = T[lang].place;
      document.getElementById("cog").hidden = true;
      document.getElementById("done").hidden = false;
      scrollTo(0, 0);
    },
    function (why) {
      b.disabled = false;
      b.textContent = T[lang].place;
      var txt = Object.keys(o)
        .filter(function (k) {
          return k[0] !== "_";
        })
        .map(function (k) {
          return k + ": " + o[k];
        })
        .join("\n");
      showErr(m, o, txt, why);
    },
  );
});
var io =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      )
    : null;
function reveal(el) {
  if (io) io.observe(el);
  else el.classList.add("in");
}
document
  .querySelectorAll(
    ".hd,.col>div,.story .sg>div:last-child>*,.ft,.gal img,.ac,.info>div,.contact form,.hero h1,.hero p,.hero .btns",
  )
  .forEach(function (el) {
    el.classList.add("rv");
    el.style.setProperty(
      "--d",
      (Array.prototype.indexOf.call(el.parentNode.children, el) % 4) * 90 + "ms",
    );
    reveal(el);
  });
var hd = document.querySelector("header"),
  hero = document.getElementById("home"),
  hb = hero.querySelector(".w"),
  RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
function onS() {
  var s = scrollY;
  hd.classList.toggle("sc", s > 8);
  if (!RM && s < innerHeight * 1.2) {
    hero.style.setProperty("--py", s * 0.18 + "px");
    hb.style.opacity = Math.max(0, 1 - s / (innerHeight * 0.75));
    hb.style.transform = "translateY(" + s * 0.08 + "px)";
  }
}
var tk = false;
addEventListener(
  "scroll",
  function () {
    if (!tk) {
      tk = true;
      requestAnimationFrame(function () {
        tk = false;
        onS();
      });
    }
  },
  { passive: true },
);
if (io) {
  var links = document.querySelectorAll("header nav a"),
    so = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting)
            links.forEach(function (a) {
              a.classList.toggle("act", a.getAttribute("href") === "#" + e.target.id);
            });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
  document.querySelectorAll("main section[id]").forEach(function (s) {
    so.observe(s);
  });
}
document.querySelectorAll("[data-lb]").forEach(function (el) {
  el.tabIndex = 0;
  el.setAttribute("role", "button");
});
document.addEventListener("keydown", function (e) {
  if (
    (e.key === "Enter" || e.key === " ") &&
    e.target.hasAttribute &&
    e.target.hasAttribute("data-lb")
  ) {
    e.preventDefault();
    e.target.click();
  }
});
if (matchMedia("(hover:hover)").matches)
  document.addEventListener(
    "pointermove",
    function (e) {
      var b = e.target.closest && e.target.closest(".btn");
      if (b) {
        var r = b.getBoundingClientRect();
        b.style.setProperty("--mx", e.clientX - r.left + "px");
        b.style.setProperty("--my", e.clientY - r.top + "px");
      }
    },
    { passive: true },
  );
render();
route();
document
  .getElementById("home")
  .style.setProperty("--hbg", "url(" + new URL(IMG.tata, location.href).href + ")");
