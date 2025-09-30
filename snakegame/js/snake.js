const gameBoard = document.getElementById('gameBoard');
// gameboard canvas context getting
const context = gameBoard.getContext('2d');
const scoretext = document.getElementById('scoreVal');

// calling width and height
const WIDTH = gameBoard.width;
const HEIGHT = gameBoard.height;
const UNIT = 25;

//setting variable
let foodX;
let foodY;

// speed of the moving snake left to right
let xVel = 25;
let yVel = 0;

//score variable 
let score = 0;

//if the press the key game will start
let active = true;

let started = false;
//creating snake 
let snake = [
   {x:UNIT*3,y:0},//4th square
   {x:UNIT*2,y:0},//3rd square
   {x:UNIT,y:0}, //2nd square
   {x:0,y:0} //1st square
];


// adding event for keyboard
window.addEventListener('keydown',keypress)

startGame();

function startGame(){
    // filling colors to gameboard 
      context.fillStyle='#212121';
    //   filling color to whole rectangle (0-x,0-y,width,height)
      context.fillRect(0,0,WIDTH,HEIGHT); 

    context.font = "bold 35px serif";
    context.fillStyle = "white";
    context.textAlign = "center";
    context.fillText("Press any Key to start a game!",WIDTH/2,HEIGHT/2);
    
     
}

function clearBoard(){
  // filling colors to gameboard 
  context.fillStyle='#212121';
  //   filling color to whole rectangle (0-x,0-y,width,height)
  context.fillRect(0,0,WIDTH,HEIGHT)
}

function createFood(){
    // random foodX and Y
    foodX = Math.floor(Math.random()*WIDTH/UNIT)*UNIT;
    foodY = Math.floor(Math.random()*HEIGHT/UNIT)*UNIT;

}
function displayFood(){
    context.fillStyle = 'red';
    // context.fillRect(foodX,foodY,UNIT,UNIT);
    context.beginPath();
    context.arc(foodX + UNIT / 2, foodY + UNIT / 2, UNIT / 2, 0, Math.PI * 2);
    context.fill();
}

//draw snake
function drawSnake(){
  context.fillStyle = 'aqua';

  //for visible splitted box 
  context.strokeStyle = '#212121'

  //creating variable and drawiing the snake 
  snake.forEach((snakePart)=>{
    context.fillRect(snakePart.x,snakePart.y,UNIT,UNIT)
    context.strokeRect(snakePart.x,snakePart.y,UNIT,UNIT)
       
    // context.fillStyle = 'aqua';
    // context.strokeStyle = '#212121';
    // snake.forEach(snakePart => {
    //     context.beginPath();
    //     context.arc(snakePart.x + UNIT/2, snakePart.y + UNIT/2, UNIT, 0, Math.PI * 2);
    //     context.fill();
    //     context.stroke();
  })
}

function moveSnake(){

  //adding 1 on 5th box
  const head ={x:snake[0].x+xVel,
                y:snake[0].y+yVel}

  // adding new element in array we use unshift
  snake.unshift(head)

  //growing snake
  if(snake[0].x==foodX && snake[0].y==foodY){

    //updating score
    score += 1;
    scoretext.textContent = score;
    createFood();
  }
  else{
    snake.pop() //removing last element
  }
 
   

}

//instead of calling each function it used to call all the functions in one 
function nextTick(){
  //if the snake is active
  if(active){
    setTimeout(()=>{
      clearBoard();
      displayFood();
      moveSnake();
      drawSnake();
      checkGameOver();
      nextTick();
     },200);
  }
  else{
    clearBoard();
    context.font = "bold 50px serif";
    context.fillStyle = "white";
    context.textAlign = "center";
    context.fillText("Game Over!!",WIDTH/2,HEIGHT/2);
  }
//   else if (paused) {
//     clearBoard();
//     context.font = "bold 50px serif";
//     context.fillStyle = "white";
//     context.textAlign = "center";
//     context.fillText("Paused", WIDTH / 2, HEIGHT / 2);
// }
 
}

function keypress(event){
//   if (event.code === 'Space') {
//     paused = !paused;
//     if (!paused && started) {
//         nextTick();
//     }
//     return;
// }
  if(!started){
    started = true;
    //   create and display food  
    createFood();
    displayFood();
    //draw snake
    drawSnake(); 
    nextTick();
  }
  //Google key code
  const LEFT = 37
  const UP = 38
  const RIGHT = 39
  const DOWN = 40
//checking 4 condition
  switch(true){
    case(event.keyCode==LEFT && xVel!=UNIT): //snake in left side if they press right it wont work for that we use xvel
    xVel = -UNIT;  //minize the x value for left direction
    yVel = 0;
    break;
    // right key pressed and not going left
    case(event.keyCode==RIGHT && xVel!=-UNIT):
    xVel = UNIT;  // the y value for right direction
    yVel = 0;
    break;
    // up key pressed and not going down
    case(event.keyCode==UP && yVel!=UNIT):
    xVel = 0;
    yVel = -UNIT;//minize the y value for up direction
    break;
    // down key pressed and going Up
    case(event.keyCode==DOWN && yVel!=-UNIT):
    xVel = 0;
    yVel = UNIT;
    break;
  }
}

function checkGameOver(){
  switch(true){
    case(snake[0].x<0):
    case(snake[0].x>=WIDTH):
    case(snake[0].y<0):
    case(snake[0].y>=HEIGHT):
      active=false;
      break;

  }
}