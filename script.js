let currentQuestion = null;
let previousQuestion = null;

// Trộn mảng
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Tạo câu hỏi
function generateQuestion() {
  let question;
  do {
    question = vocabulary[Math.floor(Math.random() * vocabulary.length)];
  } while (question === previousQuestion); // tránh lặp lại ngay câu trước
  previousQuestion = question;
  currentQuestion = question;

  document.getElementById("hira").textContent = question.hira;
  document.getElementById("kanjiHan").textContent = `[${question.kanji} - ${question.han}]`;

  // Tạo danh sách đáp án
  let options = [question.vi];
  while (options.length < 4) {
    const randomOption = vocabulary[Math.floor(Math.random() * vocabulary.length)].vi;
    if (!options.includes(randomOption)) {
      options.push(randomOption);
    }
  }
  shuffle(options);

  // Hiển thị đáp án
  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option");
    btn.onclick = () => checkAnswer(btn, option, question.vi);
    optionsDiv.appendChild(btn);
  });
}

// Kiểm tra đáp án
function checkAnswer(button, selected, correct) {
  const buttons = document.querySelectorAll(".option");
  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) {
      btn.classList.add("correct");
    }
    if (btn.textContent === selected && selected !== correct) {
      btn.classList.add("wrong");
    }
  });
}

// Chuyển câu tiếp theo
document.getElementById("nextBtn").addEventListener("click", generateQuestion);
document.addEventListener("keydown", e => {
  if (e.code === "Space") {
    generateQuestion();
  }
});

// Khởi động game
generateQuestion();
