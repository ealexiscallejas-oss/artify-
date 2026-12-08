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

const generateBtn = document.getElementById("generate");

generateBtn.addEventListener("click", async () => {
  const prompt = document.getElementById("prompt").value.trim();

  if (!prompt) {
    notify("Escribe una idea para comenzar.");
    return;
  }

  const style = document.querySelector(".chip.active")?.dataset.style || "Realista";

  const resultBox = document.getElementById("artify-result") || (() => {
    const box = document.createElement("div");
    box.id = "artify-result";
    generateBtn.insertAdjacentElement("afterend", box);
    return box;
  })();

  generateBtn.disabled = true;
  notify("Artify está creando tu imagen...");

  resultBox.innerHTML = "<p>Generando imagen, espera un momento...</p>";

  try {
    const response = await fetch(
      "https://artify-api-7nx0.onrender.com/api/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: `${prompt}\nEstilo: ${style}`
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Error al generar la imagen");
    }

    if (!data.image) {
      throw new Error("No se recibió ninguna imagen");
    }

    resultBox.innerHTML = "";

    const image = document.createElement("img");
    image.src = data.image;
    image.alt = "Imagen generada por Artify";
    image.style.width = "100%";
    image.style.maxWidth = "600px";
    image.style.borderRadius = "16px";

    resultBox.appendChild(image);

    notify("¡Tu imagen está lista!");

  } catch (error) {
    console.error(error);
    resultBox.textContent = error.message;
    notify("No se pudo generar la imagen.");
  } finally {
    generateBtn.disabled = false;
  }
});

