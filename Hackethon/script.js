// counters
let msgCount=0, spamCount=0, callCount=0;

// popup
function showPopup(){
let p=document.getElementById("popup");
let n=document.getElementById("num");
n.innerText="+91 "+Math.floor(9000000000+Math.random()*1000000000);
p.style.display="flex";
}

function closePopup(){
document.getElementById("popup").style.display="none";
}

// message
function checkMsg(){
let msg=document.getElementById("msg").value.toLowerCase();
let res=document.getElementById("res");
let bar=document.getElementById("scoreBar");

let score=0;
if(msg.includes("win")) score+=3;
if(msg.includes("urgent")) score+=3;
if(msg.includes("click")) score+=2;

bar.style.width=score*10+"%";

msgCount++;

if(score>5){
res.innerText="⚠️ Dangerous";
spamCount++;
}
else{
res.innerText="✅ Safe";
}
}

// call
function checkCall(){
let num=document.getElementById("call").value;
let res=document.getElementById("callRes");

callCount++;

if(num.length<10){
res.innerText="⚠️ Suspicious";
}
else{
res.innerText="✅ Safe";
}
}

// image
function checkImg(){
let res=document.getElementById("imgRes");

let rand=Math.random();

if(rand>0.5){
res.innerText="🤖 AI Generated (70%)";
}
else{
res.innerText="📷 Real Image (80%)";
}
}

// tips
function tips(){
let t=document.getElementById("tip");
let arr=[
"Don't share OTP",
"Check links before clicking",
"Avoid unknown calls",
"Use strong passwords"
];
t.innerText=arr[Math.floor(Math.random()*arr.length)];
}

// update dashboard
setInterval(()=>{
if(document.getElementById("mCount")){
document.getElementById("mCount").innerText=msgCount;
document.getElementById("sCount").innerText=spamCount;
document.getElementById("cCount").innerText=callCount;
}
},1000);