
let squareArea = document.querySelector("#squarearea");
let squareCount = parseInt(Math.random()*21)+30; //30-50

let topZIndex = 0;
let topSquare = null;

// Add Square button
document.querySelector('#add').onclick = addSquare;

// Change Colors button
document.querySelector('#changeColors').onclick = changeColors;

function addSquare(){
    let square = document.createElement("div");
    square.className = "square";

    // Random size between 45 and 55
    let size = Math.floor(Math.random() * 11) + 45;

    square.style.width = size + "px";
    square.style.height = size + "px";

    square.style.backgroundColor = getRandomColor();

    square.style.top = parseInt(Math.random()*(300-size))+"px";
    square.style.left = parseInt(Math.random()*(700-size))+"px";

    // Square click behavior
    square.onclick = function(){

        if(topSquare == this){
            this.remove();
            topSquare = null;
        }
        else{
            topZIndex++;
            this.style.zIndex = topZIndex;
            topSquare = this;
        }

    };

    squareArea.append(square);
}

// Updated onload
window.onload = function(){
    for(let i = 0; i < squareCount; i++){
        addSquare();
    }
};

// Change all square colors
function changeColors(){
    let squares = document.querySelectorAll(".square");

    for(let i = 0; i < squares.length; i++){
        squares[i].style.backgroundColor = getRandomColor();
    }
}

function getRandomColor(){
    let possibleLetters = "0123456789ABCDEF";
    let color="#";

    for(let i = 0;i <6;i++){
        let position = parseInt(Math.random()*
        possibleLetters.length);

        color+=possibleLetters.charAt(position);
    }

    return color;
}
