let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let winLine = document.querySelector("#win-line");

let localModeBtn = document.querySelector("#local-mode");
let aiModeBtn = document.querySelector("#ai-mode");

let turnO = true;
let count = 0;
let vsAI = false;
let playerSymbol = "O";
let aiSymbol = "X";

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
  count = 0;
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
  winLine.style.transform = "scaleX(0)";
};

localModeBtn.addEventListener("click", () => {
  vsAI = false;
  resetGame();
});

aiModeBtn.addEventListener("click", () => {
  vsAI = true;
  resetGame();
});

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (!vsAI) {
      makeMove(box, turnO ? "O" : "X");
      turnO = !turnO;
    } else {
      if (turnO) {
        makeMove(box, playerSymbol);
        turnO = false;
        if (!checkWinner() && count < 9) aiMove();
      }
    }
  });
});

function makeMove(box, symbol) {
  if (box.innerText === "") {
    box.innerText = symbol;
    box.classList.add(symbol.toLowerCase());
    box.disabled = true;
    count++;
    checkWinner();
  }
}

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
    box.classList.remove("o", "x", "win");
    box.style.backgroundColor = "#095256";
  }
};

function drawWinLine(pattern) {
  let lineStyles = {
    "0,1,2": { rotate: "0deg", top: "16.5%", left: "50%" },
    "3,4,5": { rotate: "0deg", top: "50%", left: "50%" },
    "6,7,8": { rotate: "0deg", top: "83.5%", left: "50%" },

    "0,3,6": { rotate: "90deg", top: "50%", left: "16.5%" },
    "1,4,7": { rotate: "90deg", top: "50%", left: "50%" },
    "2,5,8": { rotate: "90deg", top: "50%", left: "83.5%" },

    "0,4,8": { rotate: "45deg", top: "50%", left: "50%" },
    "2,4,6": { rotate: "-45deg", top: "50%", left: "50%" },
  };

  let key = pattern.join(",");
  if (lineStyles[key]) {
    let { rotate, top, left } = lineStyles[key];
    winLine.style.top = top;
    winLine.style.left = left;
    winLine.style.transform = `translate(-50%, -50%) rotate(${rotate}) scaleX(1)`;
  }
}

const showWinner = (winner, pattern) => {
  msg.innerText = `🎉 Winner: ${winner}`;
  msgContainer.classList.remove("hide");
  pattern.forEach((i) => boxes[i].classList.add("win"));
  drawWinLine(pattern);
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;
    if (val1 && val1 === val2 && val2 === val3) {
      showWinner(val1, pattern);
      return true;
    }
  }
  if (count === 9) gameDraw();
  return false;
};

function aiMove() {
  let bestMove = findBestMove();
  if (bestMove !== null) {
    makeMove(boxes[bestMove], aiSymbol);
    turnO = true;
  }
}

function findBestMove() {
  for (let [a, b, c] of winPatterns) {
    let values = [boxes[a].innerText, boxes[b].innerText, boxes[c].innerText];
    if (
      values.filter((v) => v === aiSymbol).length === 2 &&
      values.includes("")
    ) {
      return [a, b, c][values.indexOf("")];
    }
  }

  for (let [a, b, c] of winPatterns) {
    let values = [boxes[a].innerText, boxes[b].innerText, boxes[c].innerText];
    if (
      values.filter((v) => v === playerSymbol).length === 2 &&
      values.includes("")
    ) {
      return [a, b, c][values.indexOf("")];
    }
  }

  if (boxes[4].innerText === "") return 4;

  let corners = [0, 2, 6, 8];
  for (let i of corners) if (boxes[i].innerText === "") return i;

  let sides = [1, 3, 5, 7];
  for (let i of sides) if (boxes[i].innerText === "") return i;

  return null;
}

resetBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", resetGame);
