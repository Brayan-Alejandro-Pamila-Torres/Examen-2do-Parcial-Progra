const QUESTIONS = require("../data/questions");

// --- 1) Enviar preguntas al frontend ---
const startQuiz = (req, res) => {
  console.log("Acceso concedido al api /api/questions/start a Alejandro");

  // Mezcla las preguntas y selecciona 8 al azar
  const shuffled = QUESTIONS.sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 8); // solo 8 preguntas

  // Crea la copia pública para el front con ID secuencial
  const publicQuestions = selected.map(({ id, text, options }, index) => ({
    id: index + 1,       // Número que verá el usuario (1 a 8)
    originalId: id,      // ID original para calificar
    text,
    options
  }));

  res.status(200).json({
    message: "Preguntas aleatorias listas. ¡Éxito!",
    questions: publicQuestions
  });
};

// --- 2) Recibir y evaluar respuestas ---
const submitAnswers = (req, res) => {
  console.log("Acceso concedido al api /api/questions/submit a Alejandro");
  console.log("JSON recibido del front:", req.body);

  const userAnswers = Array.isArray(req.body.answers) ? req.body.answers : [];

  let score = 0;
  const details = [];

  // Recorre las respuestas enviadas por el usuario
  for (const userAns of userAnswers) {
    // Busca la pregunta original en el banco
    const q = QUESTIONS.find(q => q.id === userAns.originalId);
    if (!q) continue; // Si no se encuentra, la ignoramos

    const isCorrect = userAns.answer == q.correct;
    if (isCorrect) score++;

    details.push({
      id: userAns.id,          // Número que vio el usuario
      text: q.text,
      yourAnswer: userAns.answer,
      correctAnswer: q.correct,
      correct: isCorrect
    });
  }

  return res.status(200).json({
    message: "Respuestas evaluadas.",
    score,
    total: userAnswers.length,
    details
  });
};

module.exports = { startQuiz, submitAnswers };
