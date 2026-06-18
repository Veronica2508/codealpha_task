// =======================================
// FLASHCARD QUIZ APP
// PART 3C
// =======================================

let currentQuiz = Number(localStorage.getItem("currentQuiz")) || 1;
let currentCard = 0;

// Temporary Data
// (Will be replaced by 100 flashcards in Part 3E)

// Load the selected quiz

let flashcards = quizData[currentQuiz];

// If the quiz doesn't exist, load Quiz 1

if(!flashcards){

flashcards = quizData[1];

}

const question =
document.getElementById("question");

const answer =
document.getElementById("answer");

const currentCardText =
document.getElementById("currentCard");

const totalCards =
document.getElementById("totalCards");

const progressFill =
document.getElementById("progressFill");

const flashcard =
document.getElementById("flashcard");

const showBtn =
document.getElementById("showAnswerBtn");

const hideBtn =
document.getElementById("hideAnswerBtn");

const nextBtn =
document.getElementById("nextBtn");

const prevBtn =
document.getElementById("prevBtn");

const quizTitle =
document.getElementById("quizTitle");

// ----------------------------

quizTitle.innerHTML =

"Quiz " + currentQuiz;

// ----------------------------

function loadCard(){

    if(!flashcards || flashcards.length===0){

        question.innerHTML="No Flashcards Available";
        answer.innerHTML="";
        return;

    }

    question.innerHTML=flashcards[currentCard].question;

    answer.innerHTML=flashcards[currentCard].answer;

    currentCardText.innerHTML=currentCard+1;

    totalCards.innerHTML=flashcards.length;

    progressFill.style.width=((currentCard+1)/flashcards.length)*100+"%";

    flashcard.classList.remove("flip");

    

}

loadCard();

// ----------------------------

showBtn.onclick = function(){

flashcard.classList.add("flip");

}

hideBtn.onclick = function(){

flashcard.classList.remove("flip");

}

// ----------------------------

nextBtn.onclick = function(){

if(currentCard < flashcards.length-1){

currentCard++;

loadCard();

}

}

// ----------------------------

prevBtn.onclick = function(){

if(currentCard >0){

currentCard--;

loadCard();

}

}

// ----------------------------

document.addEventListener("keydown",function(e){

if(e.key==="ArrowRight"){

nextBtn.click();

}

if(e.key==="ArrowLeft"){

prevBtn.click();

}

if(e.key===" "){

e.preventDefault();

flashcard.classList.toggle("flip");

}

});
// =======================================
// PART 3D
// Add • Edit • Delete • Save
// =======================================

// Get Input Fields

const questionInput =
document.getElementById("questionInput");

const answerInput =
document.getElementById("answerInput");

const addBtn =
document.getElementById("addBtn");

const editBtn =
document.getElementById("editBtn");

const deleteBtn =
document.getElementById("deleteBtn");


// Show current card in editor

function fillInputs(){

questionInput.value =
flashcards[currentCard].question;

answerInput.value =
flashcards[currentCard].answer;

}

fillInputs();


loadCard();
fillInputs();


// ----------------------------
// Add New Flashcard
// ----------------------------

addBtn.onclick = function(){

let q = questionInput.value.trim();

let a = answerInput.value.trim();

if(q==="" || a===""){

alert("Please enter both Question and Answer.");

return;

}

flashcards.push({
    

question:q,

answer:a

});
quizData[currentQuiz]=flashcards; 

currentCard = flashcards.length-1;

loadCard();

alert("Flashcard Added Successfully!");

}


// ----------------------------
// Edit Flashcard
// ----------------------------

editBtn.onclick = function(){

flashcards[currentCard].question =
questionInput.value;

flashcards[currentCard].answer =
answerInput.value;

loadCard();

alert("Flashcard Updated!");
quizData[currentQuiz]=flashcards;

}


// ----------------------------
// Delete Flashcard
// ----------------------------

deleteBtn.onclick = function(){

if(flashcards.length==1){

alert("At least one flashcard must remain.");

return;

}

if(confirm("Delete this flashcard?")){

flashcards.splice(currentCard,1);

if(currentCard>0){

currentCard--;

}

loadCard();

alert("Flashcard Deleted!");

}
 quizData[currentQuiz]=flashcards;
}


// ----------------------------
// Save Data
// ----------------------------

function saveFlashcards(){

localStorage.setItem(

"flashcards",

JSON.stringify(flashcards)

);

}


// ----------------------------
// Load Data
// ----------------------------

function loadSavedFlashcards(){

let saved =

localStorage.getItem("flashcards");

if(saved){

flashcards = JSON.parse(saved);

}

}

loadSavedFlashcards();

loadCard();


// Save automatically whenever changes happen

addBtn.addEventListener(

"click",

saveFlashcards

);

editBtn.addEventListener(

"click",

saveFlashcards

);

deleteBtn.addEventListener(

"click",

saveFlashcards

);