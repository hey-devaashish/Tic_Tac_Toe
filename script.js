let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO
let count = 0; //To Track Draw

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => { //evnet listner for click effect.
  box.addEventListener("click", () => {
    // console.log("box was clicked");// whenever clicked print this msg.

    if (turnO) { // if the turnO is true the value should be = O.
      //playerO
      box.innerText = "O"; // check if turn of player O, then print O.
      turnO = false; // then turn O should off,now its player x turn.

    } else {
      //playerX
      box.innerText = "X"; // check if turn of player x, then print x.
      turnO = true; // then turn x should off,now its player o turn.
    }
    box.disabled = true; //we cant click one moretime/ add value in boxes.
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner) => {

    msg.style.background = "red";
    msg.style.color = "white";
    
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  
  msg.style.background = "darkred";
  msg.style.color = "white";
  msg.style.borderRadius = "10px";

  disableBoxes();
};

const checkWinner = () => {  //check variable.
  for (let pattern of winPatterns) { // for of loop used.

    let pos1Val = boxes[pattern[0]].innerText; //position 1.
    let pos2Val = boxes[pattern[1]].innerText; //position 2.
    let pos3Val = boxes[pattern[2]].innerText; //position 3.

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        //console.log("WINNER", pos1Val);// print who is winner.
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);