const BRAND="A un latido de ti";
document.querySelectorAll("[data-brand]").forEach(e=>e.textContent=BRAND);
document.title=BRAND+" · Prototipo";
const root=document.documentElement,eur=v=>v.toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";
function calc(){let m=0,o=+document.getElementById("kit").value;document.querySelectorAll(".opt input:checked").forEach(c=>{m+=+c.dataset.m;o+=+c.dataset.o});
document.getElementById("tm").textContent=eur(m);document.getElementById("to").textContent=eur(o);
document.getElementById("cuotas").textContent=o===149.9?"Puedes pagar el Kit Básico en 3 cuotas de unos 50 €.":""}
document.querySelectorAll(".opt input,#kit").forEach(c=>c.addEventListener("change",calc));
let size=0;
function setSize(n){root.style.setProperty("--fs",(16+n*3)+"px");document.getElementById("fs").textContent=["Letra: normal","Letra: grande","Letra: muy grande"][n]}
try{size=+localStorage.getItem("lr-size")||0;const th=localStorage.getItem("lr-theme");if(th)root.dataset.theme=th}catch(e){}
setSize(size);
document.getElementById("fs").onclick=()=>{size=(size+1)%3;setSize(size);try{localStorage.setItem("lr-size",size)}catch(e){}};
document.getElementById("th").onclick=()=>{const dark=root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
root.dataset.theme=dark?"light":"dark";try{localStorage.setItem("lr-theme",root.dataset.theme)}catch(e){}};
document.getElementById("cf").addEventListener("submit",e=>{e.preventDefault();
const n=document.getElementById("n").value.trim(),t=document.getElementById("t").value.trim(),m=document.getElementById("msg");
if(!n||!t){m.className="";m.textContent="Escribe tu nombre y tu teléfono para que podamos llamarte.";return}
m.className="ok";m.textContent="Gracias, "+n+". En una versión real te llamaríamos al "+t+" para hablar de "+document.getElementById("s").value+".";});
