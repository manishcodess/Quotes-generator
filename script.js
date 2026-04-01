const bestQuotes = [
  "Be yourself; everyone else is already taken. – Oscar Wilde",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
  "The only way to do great work is to love what you do. – Steve Jobs",
  "You miss 100% of the shots you don’t take. – Wayne Gretzky",
  "Doubt kills more dreams than failure ever will. – Suzy Kassem",
  "In the middle of every difficulty lies opportunity. – Albert Einstein",
  "If you want to go fast, go alone. If you want to go far, go together. – African Proverb",
  "Discipline is the bridge between goals and accomplishment. – Jim Rohn",
  "Your time is limited, so don’t waste it living someone else’s life. – Steve Jobs"
];
/* array of strings*/


//automtically coems
setInterval(() => {
    document.querySelector("#quotes").innerHTML=bestQuotes[Math.floor(Math.random() * bestQuotes.length)];   
}, 5000)


//after entering button
document.querySelector("button").addEventListener('click',()=>{
    document.querySelector("#quotes").innerText=bestQuotes[Math.floor(Math.random() * bestQuotes.length)];
    
})




