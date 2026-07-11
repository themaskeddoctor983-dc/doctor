const btn = document.getElementById("btn");
const message = document.getElementById("message");

if(btn){

btn.onclick=function(){

message.innerHTML="👨‍⚕️ أهلاً بك في موقع الطبيب المقنع";

message.style.color="#006d77";

message.style.fontSize="22px";

}

}

window.addEventListener("scroll",function(){

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.boxShadow="0 4px 15px rgba(0,0,0,.2)";

}else{

header.style.boxShadow="none";

}

});


// الوضع الليلي

const darkModeBtn = document.getElementById("darkModeBtn");

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

    });

}
// البحث داخل المقالات

const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup",function(){

const value = searchInput.value.toLowerCase();

const cards = document.querySelectorAll(".card");

cards.forEach(card=>{

const text = card.innerText.toLowerCase();

if(text.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}
// زر الرجوع للأعلى

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (topBtn) {

        if (window.scrollY > 300) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }

    }

});

if (topBtn) {

    topBtn.addEventListener("click", function () {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}
// خرافة أم حقيقة

const facts = [

{

question:"❌ الخرافة: المضادات الحيوية تعالج نزلات البرد.",

answer:"✅ الحقيقة: نزلات البرد فيروسية، والمضادات الحيوية تعالج البكتيريا فقط."

},

{

question:"❌ الخرافة: شرب الماء أثناء الأكل مضر.",

answer:"✅ الحقيقة: شرب الماء أثناء الأكل لا يضر معظم الأشخاص."

},

{

question:"❌ الخرافة: السكر يسبب النشاط الزائد عند الأطفال.",

answer:"✅ الحقيقة: لا توجد أدلة قوية تثبت ذلك بشكل عام."

},

{

question:"❌ الخرافة: كل صداع يعني ارتفاع ضغط الدم.",

answer:"✅ الحقيقة: الصداع له أسباب كثيرة، وليس دائمًا بسبب ارتفاع ضغط الدم."

}

];

const fact=document.getElementById("fact");

const answer=document.getElementById("answer");

const next=document.getElementById("nextFact");

if(next){

next.addEventListener("click",function(){

const random=Math.floor(Math.random()*facts.length);

fact.innerHTML=facts[random].question;

answer.innerHTML=facts[random].answer;

});

}
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const feedbackMessage = document.getElementById("feedbackMessage");

if (yesBtn) {
    yesBtn.onclick = function () {
        feedbackMessage.innerHTML = "💚 شكراً لك";
    };
}

if (noBtn) {
    noBtn.onclick = function () {
        feedbackMessage.innerHTML = "✍️ شكراً على رأيك";
    };
}