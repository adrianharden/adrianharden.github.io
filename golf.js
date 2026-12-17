
let ballX = 100;
let ballY = 250;

let ballSpeedX = 0;
let ballSpeedY = 0;

let holeX = 700;
let holeY = 250;

let strokes = 0;
let aiming = false;
let won = false;

function setup() {
  createCanvas(800, 500);
}

function draw() {
  background(80, 160, 80);

  fill(110, 190, 100);
  rect(20, 20, 760, 460,);

  fill(20);
  ellipse(holeX, holeY, 32, 32);

  

  ballX = ballX + ballSpeedX;
  ballY = ballY + ballSpeedY;

  ballSpeedX = ballSpeedX * 0.98;
  ballSpeedY = ballSpeedY * 0.98;

  if (abs(ballSpeedX) < 0.1) {
    ballSpeedX = 0;
  }

  if (abs(ballSpeedY) < 0.1) {
    ballSpeedY = 0;
  }

  if (ballX < 35 || ballX > 765) {
    ballSpeedX = -ballSpeedX;
  }

  if (ballY < 35 || ballY > 465) {
    ballSpeedY = -ballSpeedY;
  }

  fill(255);
  ellipse(ballX, ballY, 20, 20);

  if (aiming) {
    stroke(255);
    strokeWeight(2);
    line(ballX, ballY, mouseX, mouseY);
  }

  noStroke();

  fill(255);
  textSize(22);
  text("Strokes: " + strokes, 40, 50);

  if (dist(ballX, ballY, holeX, holeY) < 16 &&
      abs(ballSpeedX) < 2 &&
      abs(ballSpeedY) < 2) {
    won = true;
    ballSpeedX = 0;
    ballSpeedY = 0;
  }

  if (won) {
    fill(255, 230, 0);
    textSize(40);
    textAlign(CENTER);
    text("YOU GOT IT!", 400, 250);
    textAlign(LEFT);
  }

  fill(255);
  textSize(15);
  text("Drag backwards and release to putt!", 40, 460);

  fill(200, 50, 50);
  rect(650, 35, 110, 35,);

  fill(255);
  textSize(16);
  text("RESTART", 670, 58);
}

function mousePressed() {

  if (mouseX > 650 && mouseX < 760 &&
      mouseY > 35 && mouseY < 70) {

    ballX = 100;
    ballY = 250;
    ballSpeedX = 0;
    ballSpeedY = 0;
    strokes = 0;
    won = false;
    return;
  }

  if (dist(mouseX, mouseY, ballX, ballY) < 30 &&
      ballSpeedX == 0 &&
      ballSpeedY == 0 &&
      !won) {
    aiming = true;
  }
}

function mouseReleased() {
  if (aiming) {
    ballSpeedX = (ballX - mouseX) * 0.08;
    ballSpeedY = (ballY - mouseY) * 0.08;

    strokes = strokes + 1;
    aiming = false;
  }
}
