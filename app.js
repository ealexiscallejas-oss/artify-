const views = ["create","projects","inspiration"];
const crumb = document.getElementById("crumb-current");
function showView(name){
  views.forEach(v=>document.getElementById(v+"-view").classList.toggle("active",v===name));
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  crumb.textContent = ({create:"Crear diseño",projects:"Mis proyectos",inspiration:"Inspiración"})[name] || "Crear diseño";
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.goto)));
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{
  document.getElementById("prompt").value=b.dataset.prompt;
  showView("create");
  document.getElementById("prompt").focus();
}));
document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".chip").forEach(x=>x.classList.remove("active")); b.classList.add("active");
}));
const toast=document.getElementById("toast");
function notify(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3200)}
document.getElementById("generate").addEventListener("click",()=>{
  const prompt=document.getElementById("prompt").value.trim();
  if(!prompt){notify("Escribe una idea para comenzar.");return;}
  const style=document.querySelector(".chip.active")?.dataset.style||"Realista";
  notify("Interfaz lista. Para generar imágenes reales falta conectar una API de IA segura. Estilo: "+style+".");
});
document.getElementById("see-all").addEventListener("click",e=>{e.preventDefault();showView("inspiration")});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}

