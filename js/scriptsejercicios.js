document.addEventListener("DOMContentLoaded", () => {
  console.log("scriptsejercicios: DOMContentLoaded");

  const btnPaleta = document.getElementById("btn-paleta");
  const contPaleta = document.getElementById("paleta-contenedor");

  function generarColorHex() {
    const random = Math.floor(Math.random() * 0xffffff)
      .toString(16)
      .padStart(6, "0");
    return `#${random.toUpperCase()}`;
  }

  function generarPaleta() {
    if (!contPaleta) {
      console.warn("No se enontro la paleta");
      return;
    }
    contPaleta.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const color = generarColorHex();
      const div = document.createElement("div");
      div.className = "swatch";
      div.style.backgroundColor = color;
      div.textContent = color;
      div.title = "Haz clic para copiar";
      div.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(color);
          div.textContent = "Copiado";
          setTimeout(() => (div.textContent = color), 800);
        } catch (err) {
          console.error("Error copiando al portapapeles:", err);
          alert("No se pudo copiar el color");
        }
      });
      contPaleta.appendChild(div);
    }
  }

  if (btnPaleta) {
    btnPaleta.addEventListener("click", generarPaleta);
  } else {
    console.warn("No hay botón para generar los colores");
  }

  const inputTarea = document.getElementById("todo-input");
  const btnAgregar = document.getElementById("btn-agregar");
  const listaTareas = document.getElementById("lista-tareas");
  let tareas = [];

  function renderizarTareas() {
    if (!listaTareas) {
      console.warn("No se encuentra la lista de tareas");
      return;
    }
    listaTareas.innerHTML = "";
    tareas.forEach((t, i) => {
      const li = document.createElement("li");
      li.style.display = "flex";
      li.style.justifyContent = "space-between";
      li.style.alignItems = "center";
      li.style.gap = "0.5rem";

      const texto = document.createElement("span");
      texto.textContent = t;

      const btnEliminar = document.createElement("button");
      btnEliminar.className = "btn";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.style.background = "#e74c3c";
      btnEliminar.addEventListener("click", () => {
        tareas.splice(i, 1);
        renderizarTareas();
      });

      li.appendChild(texto);
      li.appendChild(btnEliminar);
      listaTareas.appendChild(li);
    });
  }

  if (btnAgregar) {
    btnAgregar.addEventListener("click", () => {
      if (!inputTarea) {
        console.warn("No se encuentra el input");
        return;
      }
      const tarea = inputTarea.value.trim();
      if (!tarea) return;
      tareas.push(tarea);
      inputTarea.value = "";
      renderizarTareas();
    });
  } else {
    console.warn("No hay el botón para agregar");
  }


  const btnCargar = document.getElementById("btn-cargar");
  const ID_MENSAJE = "mensaje-cargando";
  const ID_RESULTADO = "resultado-api";

  async function cargarEpisodio() {
    console.log("cargarEpisodio: iniciando fetch");
    try {
      const elMsg = document.getElementById(ID_MENSAJE);
      if (elMsg) elMsg.style.display = "block";
    } catch (e) {}

    const cont = document.getElementById(ID_RESULTADO);
    if (cont) cont.innerHTML = "";

    const API_URL = "https://thesimpsonsquoteapi.glitch.me/quotes";

    try {
      const res = await fetch(API_URL, { method: "GET" });
      console.log("fetch realizado, status:", res.status);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status} - ${res.statusText}`);
      }

      const data = await res.json();
      console.log("Respuesta JSON:", data);


      const elMsg2 = document.getElementById(ID_MENSAJE);
      if (elMsg2) elMsg2.style.display = "none";

      if (!data || !Array.isArray(data) || data.length === 0) {
        if (cont) cont.innerHTML = "<p>No se encontro ningun dato</p>";
        return;
      }

      const item = data[0];
      const character = item.character || "Personaje";
      const image = item.image || "";
      const quote = item.quote || "";

      const html = `
        <div style="display:flex;gap:1rem;align-items:flex-start">
          <div style="max-width:220px">
            ${image ? `<img src="${image}" alt="${character}" style="width:100%;border-radius:10px">` : ""}
          </div>
          <div>
            <h3>${character}</h3>
            <p style="font-style:italic">"${quote}"</p>
          </div>
        </div>
      `;

      if (cont) cont.innerHTML = html;
    } catch (err) {
      console.error("Error al cargar la API", err);
      try {
        const elMsg3 = document.getElementById(ID_MENSAJE);
        if (elMsg3) elMsg3.style.display = "none";
      } catch (e) {}
      if (cont) cont.innerHTML = `<p style="color:#c00">Error al cargar datos: ${err.message}</p>`;
    }
  }

  if (btnCargar) {
    btnCargar.addEventListener("click", cargarEpisodio);
  } else {
    console.warn("No se encuentra el boton para cargar el episodio");
  }
});