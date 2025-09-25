console.log(`all set...`);
let choice = ["rock" , "paper" , "scissor"]; 
let img = document.querySelectorAll("img");
let result = document.querySelector(".result")
let hScore = document.querySelector(".h-score")
let cScore = document.querySelector(".c-score")
hScore.textContent = 0;
cScore.textContent = 0;
img.forEach((i)=>{
    i.addEventListener("click",(e)=>{
        let h_Choice = e.target.getAttribute("alt");
       let c_Choice =  computerChoice();
        checkWinner(h_Choice,c_Choice)
    })
})
function computerChoice() {
    let random = Math.floor(Math.random()*3);
    let compChoice = choice[random]
    return compChoice;
}
function checkWinner(h,c) {
    result.classList.remove("win" , "lose" , "draw")
    if(h === c){
        result.textContent = "it's a draw";
        result.classList.add("draw");
    }
    else{
        let hWin =    (h === "rock" && c === "scissor") ||
        (h === "paper" && c === "rock")||
        (h === "scissor" && c === "paper")
        if(hWin){
            result.textContent = `You Win! ${h} beats ${c}`
            result.classList.add("win")
            hScore.textContent = parseInt(hScore.textContent) + 1;
        }
        else{
            result.textContent = `Computer Win! ${c} beats ${h}`
            result.classList.add("lose")
            cScore.textContent = parseInt(cScore.textContent) + 1;
        }
    }
}