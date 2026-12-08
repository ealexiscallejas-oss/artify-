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

document.getElementById("generate").addEventListener("click", async () => {
  const prompt = document.getElementById("prompt").value.trim();

  if (!prompt) {
    notify("Escribe una idea para comenzar.");
    return;
  }

  const style = document.querySelector(".chip.active")?.dataset.style || "Realista";

  notify("Generando tu imagen...");

  try {
    const response = await fetch(
      "https://artify-api-7nx0.onrender.com/api/generate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: prompt + ". Estilo: " + style
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Error al generar");
    }

    const img = document.getElementById("generated-image");
    img.src = data.image;
    img.style.display = "block";

    notify("¡Imagen generada correctamente!");

  } catch (error) {
    console.error(error);
    notify("No se pudo generar la imagen: " + error.message);
  }
});
