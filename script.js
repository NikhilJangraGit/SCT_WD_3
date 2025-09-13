const quizData = [
    {
    type: "single",
    question: "Which language runs in the browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
    },
    {
    type: "multi",
    question: "Which of the following are programming languages?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: ["Python", "Java"]
    },
    {
    type: "text",
    question: "Fill in the blank: CSS stands for ______ Style Sheets.",
    answer: "Cascading"
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quizData[currentQuestion];
    document.getElementById("question").innerText = q.question;
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    if (q.type === "single") {
    q.options.forEach(opt => {
        optionsDiv.innerHTML += `
        <label><input type="radio" name="option" value="${opt}"> ${opt}</label>
        `;
    });
    } 
    else if (q.type === "multi") {
    q.options.forEach(opt => {
        optionsDiv.innerHTML += `
        <label><input type="checkbox" name="option" value="${opt}"> ${opt}</label>
        `;
    });
    } 
    else if (q.type === "text") {
    optionsDiv.innerHTML = `<input type="text" id="textAnswer" placeholder="Your answer">`;
    }
}

function nextQuestion() {
    const q = quizData[currentQuestion];
    let answer;

    if (q.type === "single") {
    const selected = document.querySelector('input[name="option"]:checked');
    if (selected && selected.value === q.answer) score++;
    } 
    else if (q.type === "multi") {
    const selected = [...document.querySelectorAll('input[name="option"]:checked')].map(e => e.value);
    if (JSON.stringify(selected.sort()) === JSON.stringify(q.answer.sort())) score++;
    } 
    else if (q.type === "text") {
    const textAnswer = document.getElementById("textAnswer").value.trim();
    if (textAnswer.toLowerCase() === q.answer.toLowerCase()) score++;
    }

    currentQuestion++;
    if (currentQuestion < quizData.length) {
    loadQuestion();
    } else {
    document.getElementById("question").style.display = "none";
    document.getElementById("options").style.display = "none";
    document.querySelector("button").style.display = "none";
    document.getElementById("result").innerText = `🎉 Your Score: ${score} / ${quizData.length}`;
    }
}

loadQuestion();
