let buttons=document.querySelectorAll(".btn")
let resetbutton=document.querySelector(".reset")
let newgame=document.querySelector(".new-btn")
let msgcont=document.querySelector(".msg")
let mainmsg=document.querySelector(".msgpara")
let turnO=true;

const winningpatterns=[
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 8],
    [2, 5, 8],
    [2, 4, 6], 
    [3, 4, 5],
    [6, 7, 8]
];
buttons.forEach((btn)=> {
    btn.addEventListener("click",()=>{
       if(turnO){
        btn.innerHTML="O"
        turnO=false;
       }
       else{
        btn.innerHTML="X"
        turnO=true;
       }
       btn.disalbed=true;
       checkWinner()
    })
});
const disableBoxes=()=>{
    for (let btn of buttons) {
        btn.disabled=true;
        
    }
}

const showWinner=(winner)=>{
    mainmsg.innerText=`Congratulations,Winner is ${winner}`
    msgcont.classList.remove("hide")
    disableBoxes()
}

const checkWinner=()=>{
    for (let pattern of winningpatterns) {
        console.log(buttons[pattern[0]].innerText,
             buttons[pattern[1]].innerText,
             buttons[pattern[2].innerText])

             let onepos=buttons[pattern[0]].innerText
let twopos=buttons[pattern[1]].innerText
let threepos=buttons[pattern[2]].innerText
        if( onepos != "" && twopos !="" && threepos!=""){
            if(onepos=== twopos && twopos===threepos){
                console.log("winner",onepos)
    
                showWinner(onepos)
            }
        }
    }
}

const enableboxes=()=>{
    for (let btn of buttons) {
        btn.disabled =true
        btn.innerText=""
    }
}
const resetgame=()=>{
    turnO=true
 enableboxes()
 msgcont.classList.add("hide")

}
newgame.addEventListener("click",resetgame)
resetbutton.addEventListener("click",resetgame)