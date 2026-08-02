let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let count = 0;
let turnO = true; // O starts first

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];


/* Reset Game */
const resetGame = () => {
    turnO = true;
    count = 0;

    enableBoxes();

    msgContainer.classList.add("hide");
};


/* Box Click */
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;

        count++;

        checkWinner();
    });

});


/* Disable all boxes */
const disableBoxes = () => {

    for (let box of boxes) {
        box.disabled = true;
    }

};


/* Enable all boxes */
const enableBoxes = () => {

    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }

};


/* Show Winner */
const showWinner = (winner) => {

    msg.innerText = `Congratulations! Winner is ${winner}`;

    msgContainer.classList.remove("hide");

};


/* Show Draw */
const gameDraw = () => {

    msg.innerText = "Game was a Draw!";

    msgContainer.classList.remove("hide");

};


/* Check Winner */
const checkWinner = () => {

    for (let pattern of winPatterns) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;


        if (
            pos1val !== "" &&
            pos2val !== "" &&
            pos3val !== ""
        ) {

            if (
                pos1val === pos2val &&
                pos2val === pos3val
            ) {

                showWinner(pos1val);

                disableBoxes();

                return;
            }
        }
    }


    /* Draw condition */
    if (count === 9) {

        gameDraw();

    }

};


/* New Game Button */
newBtn.addEventListener("click", resetGame);


/* Reset Button */
resetBtn.addEventListener("click", resetGame);