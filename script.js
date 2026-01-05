const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const result = document.getElementById("result");
const error = document.getElementById("error");
const wordEl = document.getElementById("word");
const phoneticEl = document.getElementById("phonetic");
const definitionsEl = document.getElementById("definitions");
const audioBtn = document.getElementById("audioBtn");

let audio;

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const word = input.value.trim();

  error.textContent = "";
  result.style.display = "none";
  definitionsEl.innerHTML = "";
  audioBtn.style.display = "none";

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    displayWord(data[0]);
  } catch {
    error.textContent = "Word not found. Try another word.";
  }
});

function displayWord(data) {
  result.style.display = "block";
  wordEl.textContent = data.word;

  if (data.phonetics.length > 0) {
    phoneticEl.textContent = data.phonetics[0].text || "";
    if (data.phonetics[0].audio) {
      audio = new Audio(data.phonetics[0].audio);
      audioBtn.style.display = "inline-block";
      audioBtn.onclick = () => audio.play();
    }
  }

  data.meanings.forEach(meaning => {
    meaning.definitions.forEach(def => {
      const div = document.createElement("div");
      div.className = "definition";
      div.innerHTML = `
        <strong>${meaning.partOfSpeech}</strong>
        <p>${def.definition}</p>
        ${def.example ? `<em>Example: ${def.example}</em>` : ""}
      `;
      definitionsEl.appendChild(div);
    });
  });
}
