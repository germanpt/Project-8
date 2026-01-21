const leftImg = document.getElementById("icon1img");
const rightImg = document.getElementById("icon2img");
const verticalImg = document.getElementById("topimg");

const infoLeft = document.getElementById("icon1");
const infoRight = document.getElementById("icon2");

const btnToggle = document.getElementById("strt");
const btnReset = document.getElementById("reset");

let timerId = null;
let isMoving = false;

let leftPos = 0;
let rightPos = 450;
let topPos = 450;

let leftSpeed = 3;
let rightSpeed = -3;
let topSpeed = -2;

function updatePositions() {
  leftPos += leftSpeed;
  rightPos += rightSpeed;
  topPos += topSpeed;

  if (leftPos <= 0 || leftPos >= 450) {
    leftSpeed = -leftSpeed;
  }

  if (rightPos <= 0 || rightPos >= 450) {
    rightSpeed = -rightSpeed;
  }

  if (topPos <= 0 || topPos >= 450) {
    topSpeed = -topSpeed;
  }

  leftImg.style.left = leftPos + "px";
  rightImg.style.left = rightPos + "px";
  verticalImg.style.top = topPos + "px";

  infoLeft.innerText = `<img src="icon1.gif" style="left=${leftPos}px">`;
  infoRight.innerText = `<img src="icon2.gif" style="left=${rightPos}px">`;
}

btnToggle.onclick = function () {
  if (isMoving === false) {
    timerId = setInterval(updatePositions, 25);
    btnToggle.value = "stop";
    isMoving = true;
  } else {
    clearInterval(timerId);
    btnToggle.value = "start";
    isMoving = false;
  }
};

btnReset.onclick = function () {
  clearInterval(timerId);
  isMoving = false;
  btnToggle.value = "start";

  leftPos = 0;
  rightPos = 450;
  topPos = 450;

  leftImg.style.left = leftPos + "px";
  rightImg.style.left = rightPos + "px";
  verticalImg.style.top = topPos + "px";

  infoLeft.innerText = `<img src="icon1.gif" style="left=${leftPos}px">`;
  infoRight.innerText = `<img src="icon2.gif" style="left=${rightPos}px">`;
};
