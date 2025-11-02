const API = "http://localhost:3000/api/questions";

// --- Selectores actualizados ---
// El botón original 'btnCargar' ahora es 'btnIniciarJava'
const btnIniciarJava = document.getElementById("btnIniciarJava"); 
// Nueva sección que debemos ocultar/mostrar
const certificacionesGrid = document.getElementById("certificacionesGrid"); 

const quizForm = document.getElementById("quizForm");
const listaPreguntas = document.getElementById("listaPreguntas");
const resultado = document.getElementById("resultado");
let preguntas = [];

// --- Event Listener actualizado ---
// Ahora 'escuchamos' el clic solo en el botón de Java
btnIniciarJava.addEventListener("click", async () => {
  const res = await fetch(`${API}/start`, { method: "POST" });
  const data = await res.json();
  preguntas = data.questions;

  listaPreguntas.innerHTML = "";
  preguntas.forEach(q => {
    const div = document.createElement("div");
    div.className = "card"; // Usamos tu clase 'card' existente para las preguntas
    div.innerHTML = `
      <p><strong>${q.id}.</strong> ${q.text}</p>
      ${q.options.map(opt => `
        <label>
          <input type="radio" name="q_${q.id}" value="${opt}"> ${opt}
        </label>
      `).join("")}
    `;
    listaPreguntas.appendChild(div);
  });

  // --- Lógica de visualización actualizada ---
  quizForm.style.display = "block";       // Muestra el examen
  certificacionesGrid.style.display = "none"; // Oculta las tarjetas de certificación
  resultado.innerHTML = "";               // Limpia resultados anteriores
});

// --- El 'submit' del formulario no cambia mucho ---
quizForm.addEventListener("submit", async e => {
  e.preventDefault();
  const answers = preguntas.map(q => {
    const selected = document.querySelector(`input[name="q_${q.id}"]:checked`);
    return { id: q.id, answer: selected ? selected.value : "" };
  });

  const res = await fetch(`${API}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers })
  });
  const data = await res.json();

  // REQUISITO TAREA: Mostrar JSON en consola del navegador
  console.log("Respuesta completa del servidor:", data);
  // -----------------------------------------------

  resultado.innerHTML = `
    <h2>Resultado: ${data.score}/${data.total}</h2>
    ${data.details.map(d => `
      <div class="card">
        <p><strong>${d.text}</strong></p>
        <p>Tu respuesta: ${d.yourAnswer ?? "(sin responder)"}</p>
        <p>Correcta: ${d.correctAnswer}</p>
        <p class="${d.correct ? "ok" : "bad"}">
          ${d.correct ? "✔ Correcto" : "✖ Incorrecto"}
        </p>
      </div>
    `).join("")}
  `;
  
  // --- Lógica de visualización actualizada ---
  quizForm.style.display = "none";        // Oculta el examen
  certificacionesGrid.style.display = "grid"; // Muestra las tarjetas de nuevo
  // (El estilo 'grid' es por el que le dimos en CSS, 'block' también funcionaría)
});

// Verificar si el usuario pagó antes de aplicar el examen
document.addEventListener('DOMContentLoaded', () => {
    const usuario = JSON.parse(localStorage.getItem('usuarioActual'));
    const aplicarBtn = document.getElementById('aplicarExamenBtn');

    if (aplicarBtn) {
        aplicarBtn.addEventListener('click', (e) => {
            if (!usuario || !usuario.pagado) {
                e.preventDefault();
                alert('Debes pagar el examen antes de poder aplicarlo.');
            }
        });
    }
});
