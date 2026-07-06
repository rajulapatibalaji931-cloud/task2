const questions = [
{
question:"Which language is used for web page structure?",
options:["HTML","CSS","JavaScript","Python"],
answer:0
},
{
question:"Which language is used for styling web pages?",
options:["HTML","CSS","Java","Python"],
answer:1
},
{
question:"Which language makes web pages interactive?",
options:["CSS","JavaScript","C","Java"],
answer:1
},
{
question:"Which symbol is used for comments in JavaScript?",
options:["//","<!-- -->","##","**"],
answer:0
},
{
question:"Which method displays a message box?",
options:["print()","alert()","show()","display()"],
answer:1
},
{
question:"Which company developed JavaScript?",
options:["Microsoft","Netscape","Google","Apple"],
answer:1
},
{
question:"Which keyword declares a variable?",
options:["var","int","string","float"],
answer:0
},
{
question:"Which HTML tag is used for headings?",
options:["<p>","<h1>","<div>","<span>"],
answer:1
},
{
question:"Which CSS property changes text color?",
options:["font-size","color","background","margin"],
answer:1
},
{
question:"Which event occurs when a button is clicked?",
options:["onhover","onclick","onload","onsubmit"],
answer:1
}
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = -1;
let timer = 30;
let interval;

const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const username = document.getElementById("username");
const playerName = document.getElementById("playerName");
const resultName = document.getElementById("resultName");

const question = document.getElementById("question");
const questionCount = document.getElementById("questionCount");
const options = document.querySelectorAll(".option");

const scoreText = document.getElementById("score");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

const timerText = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");

startBtn.onclick = () => {

if(username.value.trim()==""){
alert("Please enter your name");
return;
}

playerName.innerText="Welcome, "+username.value;
welcomeScreen.classList.add("hidden");
quizScreen.classList.remove("hidden");

loadQuestion();

};

function loadQuestion(){

clearInterval(interval);

timer=30;
timerText.innerText="Time : "+timer+"s";

interval=setInterval(()=>{
timer--;
timerText.innerText="Time : "+timer+"s";

if(timer==0){
clearInterval(interval);
nextQuestion();
}

},1000);

selectedAnswer=-1;

let q=questions[currentQuestion];

question.innerText=q.question;

questionCount.innerText="Question "+(currentQuestion+1)+" of "+questions.length;

progressBar.style.width=((currentQuestion)/questions.length)*100+"%";

options.forEach((btn,index)=>{

btn.innerText=q.options[index];

btn.classList.remove("correct","wrong");

btn.onclick=()=>{

selectedAnswer=index;

options.forEach(b=>b.classList.remove("correct","wrong"));

if(index==q.answer){
btn.classList.add("correct");
}else{
btn.classList.add("wrong");
}

};

});

}

nextBtn.onclick=nextQuestion;

function nextQuestion(){

clearInterval(interval);

if(selectedAnswer==questions[currentQuestion].answer){
score++;
}

currentQuestion++;

if(currentQuestion<questions.length){
loadQuestion();
}else{
showResult();
}

}

function showResult(){

quizScreen.classList.add("hidden");

resultScreen.classList.remove("hidden");

resultName.innerText="Name : "+username.value;

scoreText.innerText="Score : "+score+" / "+questions.length;

let percent=(score/questions.length)*100;

percentage.innerText="Percentage : "+percent+"%";

if(percent>=80){
message.innerText="🎉 Excellent!";
}
else if(percent>=60){
message.innerText="👍 Good Job!";
}
else{
message.innerText="😊 Keep Practicing!";
}

progressBar.style.width="100%";

}

restartBtn.onclick=()=>{

currentQuestion=0;

score=0;

selectedAnswer=-1;

username.value="";

resultScreen.classList.add("hidden");

welcomeScreen.classList.remove("hidden");

};