document.addEventListener("DOMContentLoaded", () => {

  const values = [
    "Autonomy",
    "Financial Security",
    "Helping Others",
    "Creativity",
    "Leadership",
    "Stability",
    "Learning & Growth",
    "Work-Life Balance",
    "Impact",
    "Variety",
    "Recognition",
    "Flexibility",
    "Teamwork",
    "Independence",
    "Achievement",
    "Innovation",
    "Adventure",
    "Purpose",
    "Influence",
    "Continuous Learning"
  ];

  const container = document.getElementById("card-container");

  values.forEach(value => {
    const card = document.createElement("div");

    card.classList.add("card", "neutral");
    card.dataset.state = "neutral";

    card.innerHTML = `
      <div>${value}</div>
      <small>⚪ Neutral</small>
    `;

    card.addEventListener("click", () => {

      const current = card.dataset.state;
      let next;

      if (current === "neutral") next = "important";
      else if (current === "important") next = "not-important";
      else next = "neutral";

      card.dataset.state = next;

      card.classList.remove("important", "neutral", "not-important");
      card.classList.add(next);

      let label =
        next === "important" ? "⭐ Important" :
        next === "neutral" ? "⚪ Neutral" :
        "❌ Not Important";

      card.innerHTML = `<div>${value}</div><small>${label}</small>`;
    });

    container.appendChild(card);
  });
});


/* =========================
   RIASEC + VALUES ENGINE
========================= */

function getRIASECInput() {
  return {
    R: Number(document.getElementById("R").value) || 0,
    I: Number(document.getElementById("I").value) || 0,
    A: Number(document.getElementById("A").value) || 0,
    S: Number(document.getElementById("S").value) || 0,
    E: Number(document.getElementById("E").value) || 0,
    C: Number(document.getElementById("C").value) || 0
  };
}

function mapValuesToRIASEC(important) {
  let map = { R:0,I:0,A:0,S:0,E:0,C:0 };

  important.forEach(v => {

    if (["Autonomy", "Independence"].includes(v)) map.R += 1;

    if (["Learning & Growth", "Continuous Learning"].includes(v)) map.I += 1;

    if (["Creativity", "Innovation"].includes(v)) map.A += 1;

    if (["Helping Others", "Teamwork", "Purpose"].includes(v)) map.S += 1;

    if (["Leadership", "Influence", "Recognition"].includes(v)) map.E += 1;

    if (["Stability", "Financial Security", "Work-Life Balance"].includes(v)) map.C += 1;
  });

  return map;
}

function mergeScores(a, b) {
  let out = {};
  for (let k in a) {
    out[k] = (a[k] * 0.6) + (b[k] * 0.4);
  }
  return out;
}

function top3(scores) {
  return Object.entries(scores)
    .sort((a,b)=>b[1]-a[1])
    .slice(0,3);
}

function generateResults() {

  const cards = document.querySelectorAll(".card");

  let important = [];
  let neutral = [];
  let notImportant = [];

  cards.forEach(card => {
    const value = card.querySelector("div").textContent;
    const state = card.dataset.state;

    if (state === "important") important.push(value);
    if (state === "neutral") neutral.push(value);
    if (state === "not-important") notImportant.push(value);
  });

  const inferred = mapValuesToRIASEC(important);
  const input = getRIASECInput();
  const finalScore = mergeScores(inferred, input);

  const top = top3(finalScore);
  const code = top.map(t => t[0]).join("");

  let insights = [];

  if (important.includes("Helping Others")) {
    insights.push("You are strongly people-oriented.");
  }

  if (important.includes("Autonomy")) {
    insights.push("You prefer independence and flexibility.");
  }

  if (important.includes("Financial Security")) {
    insights.push("You prioritize stability.");
  }

  if (top[0][0] === "I") {
    insights.push("You lean toward analytical careers.");
  }

  if (top[0][0] === "S") {
    insights.push("You may enjoy helping or teaching roles.");
  }

  if (top[0][0] === "E") {
    insights.push("You may enjoy leadership or business roles.");
  }

  if (insights.length === 0) {
    insights.push("Your profile is balanced across multiple career paths.");
  }

  document.getElementById("results").innerHTML = `
    <div class="result-card">

      <h2>🌟 Your Career Profile</h2>

      <h3>💛 Values</h3>
      <p>${important.length} Important • ${neutral.length} Neutral • ${notImportant.length} Low Priority</p>

      <h3>🧠 RIASEC Code</h3>
      <span class="badge green">${code}</span>

      <h3>📊 Top Types</h3>
      ${top.map(t => `<span class="badge yellow">${t[0]} (${t[1].toFixed(1)})</span>`).join("")}

      <div class="insight">
        <h3>🔍 Insights</h3>
        <ul>
          ${insights.map(i => `<li>${i}</li>`).join("")}
        </ul>

        <p><strong>Reflection:</strong> How are your values showing up in your real life?</p>
      </div>

    </div>
  `;
}