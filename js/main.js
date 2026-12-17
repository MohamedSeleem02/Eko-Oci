document.documentElement.classList.add("js");
var IMG={
 "tata": "images/tata.jpg",
 "side": "images/side.jpg",
 "nad": "images/nad.jpg",
 "mag": "images/mag.jpg",
 "b450": "images/b450.jpg",
 "b900": "images/b900.jpg",
 "cv": "images/cv.jpg",
 "l450": "images/l450.jpg",
 "l900": "images/l900.jpg",
 "vr": "images/vr.jpg",
 "oil": "images/oil.jpg",
 "frames": "images/frames.jpg",
 "pcele2": "images/pcele2.jpg",
 "pcele": "images/pcele.jpg",
 "sve": "images/sve.jpg",
 "d22": "images/d22.jpg",
 "d25": "images/d25.jpg",
 "an": "images/an.jpg"
};
var T={
hr:{nHome:"Početna",nProd:"Proizvodi",nStory:"Naša priča",nContact:"Kontakt",h1a:"Med i maslinovo ulje",h1b:"sa našeg obiteljskog gospodarstva",heroP:"Obiteljsko poljoprivredno gospodarstvo iz Bratuša. Med i ekološko ekstra djevičansko maslinovo ulje.",cta1:"Više o nama",cta2:"Pogledaj proizvode",
pT1:"S naše zemlje",pT2:"na vaš stol",pSub:"Svaki proizvod izrađen je s pažnjom, prateći generacije obiteljske tradicije i ekološki prihvatljive prakse.",fAll:"Svi proizvodi",fHoney:"Med",fOil:"Maslinovo ulje",add:"Dodaj u košaricu",ok1:"Dodano",
b:{b:"Bagremov med",l:"Lipin med",cv:"Dalmatinski cvjetni med",vr:"Med od vrijesa",o:"Ekstra djevičansko maslinovo ulje"},big:" – velika tegla",oilD:"Eko maslinovo ulje",
sEb:"Naša priča",sT1:"Obiteljska tradicija,",sT2:"ukorijenjena u prirodi",sP1:"Mi smo obitelj koja s ljubavlju proizvodi domaći med i eko maslinovo ulje. Svaki korak u procesu proizvodnje radimo zajedno, od uzgoja pčela i berbe maslina, do punjenja i pakiranja gotovih proizvoda.",sP2:"Svaka tegla meda i boca maslinovog ulja nosi esenciju naše zemlje: sunčane livade, stare masline i pažljive ruke naše obitelji. Vjerujemo u rad s prirodom, a ne protiv nje.",
v1t:"Obiteljski posao",v1d:"Sve radimo zajedno, od početka do kraja",v2t:"Prirodni proces",v2d:"Bez kemikalija, bez prečaca, samo čista priroda",v3t:"Male serije",v3d:"Ručna izrada u ograničenim količinama za kvalitetu",v4t:"EKO certifikat",v4d:"Službeno certificirani ekološki proizvodi",
gEb:"Galerija",gT1:"Naši",gT2:"trenuci",aEb:"Priznanja i nagrade",aT1:"Nagrađivana",aT2:"kvaliteta",gold:"Zlato",a1t:"Zlatna medalja - Bagremov med",a1d:"Međunarodni pčelarski sajam Dalmatina 2022",a2t:"Zlatna medalja - Lipov med",a2d:"XV. međunarodni pčelarski sajam Dalmatina 2025",a3t:"Certifikat kvalitete - Lipov med",a3d:"Senzorsko ocjenjivanje meda Dalmatina 2025",a3p:"Agronomski fakultet Zagreb",
cEb:"Kontaktirajte nas",cT1:"Rado ćemo",cT2:"vas čuti",visit:"Posjetite nas",maps:"Otvori u Google Mapsu →",call:"Nazovite nas",write:"Pišite nam",hours:"Posjeti gospodarstvu",hoursD:"Svaki dan",
fT:"Pošaljite nam poruku",lName:"Vaše ime",lMail:"E-mail adresa",lMsg:"Vaša poruka",send:"Pošalji poruku",phName:"Ivan Horvat",phMail:"ivan@primjer.hr",phMsg:"Zanima me narudžba vaših proizvoda...",ok:"Otvaramo vašu e-poštu da dovršite slanje.",rights:"© 2026 Eko-Oči. Sva prava pridržana."},
en:{nHome:"Home",nProd:"Products",nStory:"Our story",nContact:"Contact",h1a:"Honey and olive oil",h1b:"from our family farm",heroP:"A family farm from Bratuš. Honey and organic extra virgin olive oil.",cta1:"More about us",cta2:"See our products",
pT1:"From our land",pT2:"to your table",pSub:"Every product is made with care, following generations of family tradition and eco-friendly practice.",fAll:"All products",fHoney:"Honey",fOil:"Olive oil",add:"Add to cart",ok1:"Added",
b:{b:"Acacia honey",l:"Linden honey",cv:"Dalmatian wildflower honey",vr:"Heather honey",o:"Extra virgin olive oil"},big:" – large jar",oilD:"Organic olive oil",
sEb:"Our story",sT1:"Family tradition,",sT2:"rooted in nature",sP1:"We are a family that lovingly makes homemade honey and organic olive oil. We do every step of production together, from raising bees and picking olives to filling and packing the finished products.",sP2:"Every jar of honey and bottle of olive oil carries the essence of our land: sunny meadows, old olive trees and the careful hands of our family. We believe in working with nature, not against it.",
v1t:"Family business",v1d:"We do everything together, start to finish",v2t:"Natural process",v2d:"No chemicals, no shortcuts, just pure nature",v3t:"Small batches",v3d:"Handmade in limited quantities for quality",v4t:"ORGANIC certified",v4d:"Officially certified organic products",
gEb:"Gallery",gT1:"Our",gT2:"moments",aEb:"Recognition and awards",aT1:"Award-winning",aT2:"quality",gold:"Gold",a1t:"Gold medal - Acacia honey",a1d:"International beekeeping fair Dalmatina 2022",a2t:"Gold medal - Linden honey",a2d:"15th international beekeeping fair Dalmatina 2025",a3t:"Quality certificate - Linden honey",a3d:"Honey sensory evaluation Dalmatina 2025",a3p:"Faculty of Agriculture Zagreb",
cEb:"Get in touch",cT1:"We’d love to",cT2:"hear from you",visit:"Visit us",maps:"Open in Google Maps →",call:"Call us",write:"Write to us",hours:"Farm visits",hoursD:"Every day",
fT:"Send us a message",lName:"Your name",lMail:"Email address",lMsg:"Your message",send:"Send message",phName:"John Smith",phMail:"john@example.com",phMsg:"I’m interested in ordering your products...",ok:"Opening your email app to finish sending.",rights:"© 2026 Eko-Oči. All rights reserved."}
};
var P=[["b","honey","450g",8,"b450"],["l","honey","450g",8,"l450"],["b","honey","900g",15,"b900",1],["l","honey","900g",15,"l900",1],["cv","honey","450g",10,"cv"],["vr","honey","330g",10,"vr",0,"center 68%"],["o","oil","0,25 L",8,"oil",0,"center 50%"],["o","oil","0,5 L",15,"oil",0,"center 50%"]];
var lang="hr",flt="all",cnt=0;
try{var s=localStorage.getItem("eo-lang");if(s&&T[s])lang=s}catch(e){}
var jar='<svg viewBox="0 0 60 80" aria-hidden="true"><rect x="12" y="6" width="36" height="12" rx="3" fill="#2b2118"/><rect x="8" y="18" width="44" height="58" rx="10" fill="#e9b341"/><rect x="14" y="34" width="32" height="24" rx="3" fill="#f7efe0"/></svg>';
var bot='<svg viewBox="0 0 60 80" aria-hidden="true"><rect x="24" y="2" width="12" height="12" rx="2" fill="#2b2118"/><path d="M24 14h12l8 18v42a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V32z" fill="#2f4a1d"/><rect x="19" y="38" width="22" height="24" rx="2" fill="#a9d36b"/></svg>';
var CART='<svg class="ic"><use href="#cart"/></svg>';
var CHECK='<svg class="ic" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>';
function add(a){
cnt++;document.getElementById("cc").textContent=cnt;
a.innerHTML=CHECK+T[lang].ok1;a.classList.add("ok");clearTimeout(a._t);a._t=setTimeout(function(){a.classList.remove("ok");a.innerHTML=CART+T[lang].add},1300);
var ct=document.querySelector(".cart");ct.classList.remove("bump");void ct.offsetWidth;ct.classList.add("bump");
if(!a.animate||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var r=a.getBoundingClientRect(),c=ct.getBoundingClientRect(),d=document.createElement("i");d.className="dot";document.body.appendChild(d);
var x0=r.left+r.width/2-8,y0=r.top+r.height/2-8,x1=c.left+c.width/2-8,y1=c.top+c.height/2-8;
d.animate([{transform:"translate("+x0+"px,"+y0+"px) scale(1)"},{transform:"translate("+((x0+x1)/2)+"px,"+(Math.min(y0,y1)-90)+"px) scale(1.2)",offset:.45},{transform:"translate("+x1+"px,"+y1+"px) scale(.3)",opacity:.5}],{duration:750,easing:"cubic-bezier(.4,0,.6,1)"}).onfinish=function(){d.remove()};
}
function render(nov){
var t=T[lang];document.documentElement.lang=lang;
document.querySelectorAll("[data-i]").forEach(function(el){el.textContent=t[el.dataset.i]});
document.querySelectorAll("[data-ph]").forEach(function(el){el.placeholder=t[el.dataset.ph]});
document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===lang)});
document.querySelectorAll(".fl button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.f===flt)});
document.getElementById("grid").innerHTML=P.filter(function(p){return flt==="all"||p[1]===flt}).map(function(p){
var oil=p[1]==="oil",title=oil?t.b.o+" "+(lang==="en"?p[2].replace(",","."):p[2]):t.b[p[0]]+(p[5]?t.big:""),desc=oil?t.oilD:t.b[p[0]]+" - "+p[2];
var pic=p[4]?'<div class="pic"><img src="'+IMG[p[4]]+'" style="object-position:'+(p[6]||"center 55%")+'" alt="'+title+'">':'<div class="pic ph'+(oil?" oil":"")+'">'+(oil?bot:jar);
return '<article class="card">'+pic+'<span class="eko"><svg class="ic"><use href="#leaf"/></svg>EKO</span></div><div class="cb"><span class="tag">'+(oil?t.fOil:t.fHoney)+'</span><h3>'+title+'</h3><p>'+desc+'</p><div class="buy"><span class="price">€'+p[3]+'.00</span><button class="btn" data-add><svg class="ic"><use href="#cart"/></svg>'+t.add+'</button></div></div></article>'}).join("");
document.querySelectorAll("#grid .card").forEach(function(c,i){c.classList.add("rv");c.style.setProperty("--d",(i%3*90)+"ms");if(nov)c.classList.add("in","nov");else reveal(c)});
}
document.querySelectorAll("[data-img]").forEach(function(el){el.src=IMG[el.dataset.img]});
document.addEventListener("click",function(e){
var l=e.target.closest("[data-l]");if(l){if(l.dataset.l===lang)return;lang=l.dataset.l;try{localStorage.setItem("eo-lang",lang)}catch(x){}document.body.classList.add("sw");setTimeout(function(){render(1);document.body.classList.remove("sw")},170);return}
var f=e.target.closest("[data-f]");if(f){if(f.dataset.f===flt)return;flt=f.dataset.f;var gr=document.getElementById("grid");gr.classList.add("out");document.querySelectorAll(".fl button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.f===flt)});setTimeout(function(){render();gr.classList.remove("out")},260);return}
var a=e.target.closest("[data-add]");if(a){add(a);return}
var z=e.target.closest("[data-lb]");var bx=document.getElementById("lbx");
if(z){bx.firstChild.src=z.src;bx.classList.add("on")}else if(bx.contains(e.target))bx.classList.remove("on")});
document.addEventListener("keydown",function(e){if(e.key==="Escape")document.getElementById("lbx").classList.remove("on")});
document.getElementById("f").addEventListener("submit",function(e){e.preventDefault();
document.getElementById("ok").textContent=T[lang].ok;
var bt=this.querySelector(".btn"),u="mailto:opgekooci@gmail.com?subject=Eko-O%C4%8Di&body="+encodeURIComponent(document.getElementById("m").value+"\n\n"+document.getElementById("n").value);bt.classList.add("go");setTimeout(function(){bt.classList.remove("go");location.href=u},750)});
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"}):null;
function reveal(el){if(io)io.observe(el);else el.classList.add("in")}
document.querySelectorAll(".hd,.col>div,.story .sg>div:last-child>*,.ft,.gal img,.ac,.info>div,form").forEach(function(el){el.classList.add("rv");el.style.setProperty("--d",(Array.prototype.indexOf.call(el.parentNode.children,el)%4*90)+"ms");reveal(el)});
var hd=document.querySelector("header"),pg=document.getElementById("prog");
addEventListener("scroll",function(){var s=scrollY,h=document.documentElement.scrollHeight-innerHeight;hd.classList.toggle("sc",s>8);pg.style.transform="scaleX("+(h>0?s/h:0)+")"},{passive:true});
if(io){var links=document.querySelectorAll("header nav a"),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("act",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});document.querySelectorAll("main section[id]").forEach(function(s){so.observe(s)})}
render();
document.getElementById("home").style.setProperty("--hbg","url("+IMG.tata+")");
