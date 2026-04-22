const questions = [
  {
    q: "Capital of India?",
    options: ["Delhi","Mumbai","Kolkata","Chennai"],
    answer: "Delhi"
  },
  {
    q: "2 + 2 = ?",
    options: ["3","4","5","6"],
    answer: "4"
  },
  {
    q: "HTML stands for?",
    options: ["Hyper Text Markup Language","High Text Machine Language","Hyper Tool ML","None"],
    answer: "Hyper Text Markup Language"
  },
  {
    q: "JS is?",
    options: ["Language","Database","OS","Browser"],
    answer: "Language"
  },
  {
    q: "CSS used for?",
    options: ["Styling","Logic","Database","Server"],
    answer: "Styling"
  }
];

let index = 0;
let score = 0;
let timer = 15;
let interval;

// load question
function loadQuestion() {
  let q = questions[index];

  document.getElementById("question").innerText = q.q;
  document.getElementById("progressText").innerText = `Question ${index+1}/${questions.length}`;
  document.getElementById("progress").style.width = ((index+1)/questions.length)*100 + "%";

  let optionsHTML = "";
  q.options.forEach(opt => {
    optionsHTML += `<button onclick="checkAnswer(this,'${opt}')">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHTML;

  startTimer();
}

// timer
function startTimer() {
  clearInterval(interval);
  timer = 15;

  interval = setInterval(()=>{
    timer--;
    document.getElementById("timer").innerText = "⏱ " + timer + "s";

    if(timer === 0){
      nextQuestion();
    }
  },1000);
}

// check answer
function checkAnswer(btn, ans) {
  clearInterval(interval);

  let correct = questions[index].answer;

  if(ans === correct){
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
  }
}

// next question
function nextQuestion() {
  index++;

  if(index >= questions.length){
    localStorage.setItem("score", score);
    window.location = "result.html";
  } else {
    loadQuestion();
  }
}

// show result
function showResult() {
  let score = localStorage.getItem("score");
  document.getElementById("score").innerText = score + " / 5";

  let msg = "";
  if(score == 5) msg = "Excellent!";
  else if(score >=3) msg = "Good Job!";
  else msg = "Try Again!";

  document.getElementById("msg").innerText = msg;
}

// restart
function restart() {
  localStorage.clear();
  window.location = "index.html";
}

// auto start quiz page
if(window.location.pathname.includes("quiz.html")){
  loadQuestion();
}