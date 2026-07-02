const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const newGameBtn = document.querySelector("#new-btn");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box)=>{

    box.addEventListener("click",()=>{

        if(turnO){
            box.innerText="O";
            box.style.color="#38bdf8";
            turnO=false;
        }else{
            box.innerText="X";
            box.style.color="#f43f5e";
            turnO=true;
        }

        box.disabled=true;
        count++;

        const winner=checkWinner();

        if(count===9 && !winner){
            gameDraw();
        }

    });

});

function gameDraw(){

    msg.innerText="🤝 It's a Draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();

}

function disableBoxes(){

    boxes.forEach((box)=>{
        box.disabled=true;
    });

}

function enableBoxes(){

    boxes.forEach((box)=>{
        box.disabled=false;
        box.innerText="";
        box.style.color="#38bdf8";
    });

}

function showWinner(winner){

    msg.innerText=`🎉 ${winner} Wins!`;
    msgContainer.classList.remove("hide");
    disableBoxes();

}

function checkWinner(){

    for(let pattern of winPatterns){

        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;

        if(pos1!=="" && pos2!=="" && pos3!==""){

            if(pos1===pos2 && pos2===pos3){

                showWinner(pos1);
                return true;

            }

        }

    }

    return false;

}

function resetGame(){

    turnO=true;
    count=0;

    enableBoxes();

    msgContainer.classList.add("hide");

}

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);