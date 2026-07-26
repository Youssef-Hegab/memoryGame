let icons = {
    faces16: [
    'fa-solid fa-face-angry', 'fa-solid fa-face-angry',
    'fa-solid fa-face-dizzy', 'fa-solid fa-face-dizzy',
    'fa-solid fa-face-flushed', 'fa-solid fa-face-flushed',
    'fa-solid fa-face-frown', 'fa-solid fa-face-frown',
    'fa-solid fa-face-grimace', 'fa-solid fa-face-grimace',
    'fa-solid fa-face-grin', 'fa-solid fa-face-grin',
    'fa-solid fa-face-grin-hearts', 'fa-solid fa-face-grin-hearts',
    'fa-solid fa-face-grin-stars', 'fa-solid fa-face-grin-stars'
    ]
,
    faces20: [
    'fa-solid fa-face-angry', 'fa-solid fa-face-angry',
    'fa-solid fa-face-dizzy', 'fa-solid fa-face-dizzy',
    'fa-solid fa-face-flushed', 'fa-solid fa-face-flushed',
    'fa-solid fa-face-frown', 'fa-solid fa-face-frown',
    'fa-solid fa-face-grimace', 'fa-solid fa-face-grimace',
    'fa-solid fa-face-grin', 'fa-solid fa-face-grin',
    'fa-solid fa-face-grin-hearts', 'fa-solid fa-face-grin-hearts',
    'fa-solid fa-face-grin-stars', 'fa-solid fa-face-grin-stars',
    'fa-solid fa-face-grin-tears', 'fa-solid fa-face-grin-tears',
    'fa-solid fa-face-grin-wide', 'fa-solid fa-face-grin-wide'
    ]
,
    faces30: [
    'fa-solid fa-face-angry', 'fa-solid fa-face-angry',
    'fa-solid fa-face-dizzy', 'fa-solid fa-face-dizzy',
    'fa-solid fa-face-flushed', 'fa-solid fa-face-flushed',
    'fa-solid fa-face-frown', 'fa-solid fa-face-frown',
    'fa-solid fa-face-grimace', 'fa-solid fa-face-grimace',
    'fa-solid fa-face-grin', 'fa-solid fa-face-grin',
    'fa-solid fa-face-grin-hearts', 'fa-solid fa-face-grin-hearts',
    'fa-solid fa-face-grin-stars', 'fa-solid fa-face-grin-stars',
    'fa-solid fa-face-grin-tears', 'fa-solid fa-face-grin-tears',
    'fa-solid fa-face-grin-wide', 'fa-solid fa-face-grin-wide',
    'fa-solid fa-face-kiss', 'fa-solid fa-face-kiss',
    'fa-solid fa-face-laugh', 'fa-solid fa-face-laugh',
    'fa-solid fa-face-laugh-beam', 'fa-solid fa-face-laugh-beam',
    'fa-solid fa-face-meh', 'fa-solid fa-face-meh',
    'fa-solid fa-face-sad-cry', 'fa-solid fa-face-sad-cry'
    ]
}

const colsMap = { faces16: 4, faces20: 4, faces30: 5 };




// Start How To Play 
let howToPlayBtn = document.querySelector(".howPlay");
let instrcBox =document.querySelector(".instruct-box");
let playIcon = document.querySelector(".togglePlay")
howToPlayBtn.addEventListener("click",function(){
    // hidden instruction box 
    instrcBox.classList.toggle("hidden");

    // swap icons
    playIcon.classList.toggle("fa-chevron-down");
    playIcon.classList.toggle("fa-chevron-up");})
// End How To Play 










// Start Game Info
let moveValue =document.querySelector(".move .statValue");
let matchValue =document.querySelector(".match .statValue");
let timeValue =document.querySelector(".time .statValue");
let select = document.getElementById("difficulty");
let newGameBtn = document.querySelector(".newGame");
let gameblockContainer = document.querySelector(".gameBlock-container");
let highScoreValue =document.querySelector(".highScore .statValue .highValue");
let blocLvl = "faces16";
let counterMatched=0;
let matchSize = 8 ;
let bestMove =0;

// used to allow only in first flip box
let timerFlag=false;

let timerCounter=0;

let clearTimerFlag=false;
// ====================================================================================













select.addEventListener("change",function(){

    // to contain new size of game 
    matchSize=this.value/2;

    // to update MatchSize 
    matchValue.textContent=`0/${matchSize}`;
    highScoreValue.textContent='0'

    // to contain new facesLvl
    blocLvl=`faces${this.value}`;

    reCreateBox();

});


newGameBtn.addEventListener("click",function(){ reCreateBox() })



function reCreateBox(){
    // to clear moveText 
    moveValue.textContent="0";


    // to clear timer
    timeValue.textContent='0:00';

    // to clear gameblockContainer  
    gameblockContainer.innerHTML='';

    // to reset counter  
    // that used to add into matches stat
    counterMatched=0;

    // used to clearTime when new game 
    clearTimerFlag=true;
    // to createBoxs
    createBoxs();
}







function createBoxs(){
    //  Change grid of gameblockContainer to colsMap lvls
    gameblockContainer.style.cssText = `grid-template-columns: repeat(${colsMap[blocLvl]}, 1fr);`;

    // to set MatchValue 
    matchValue.textContent=`0/${matchSize}`;

    // to hide gameEnd
    document.querySelector(".gameEnd").classList.add("hidden");
    // 


    // store num of boxs in arr 
    let orderBox = [...Array(icons[blocLvl].length).keys()];

    // shuffling arr to random order
    shuffle(orderBox);


    // Create boxs and 
    for (let i = 0; i < icons[blocLvl].length; i++) {
        let box = document.createElement("div");
        let icon =document.createElement("i");
        // add class to box
        box.className="box";

        // add faceLvl class   
        icon.className=`${icons[blocLvl][i]}`;
        let emojeClass =icons[blocLvl][i];
        //add dataSet to icons
        icon.setAttribute("data-emoje",emojeClass);

        box.appendChild(icon);
        box.style.order=orderBox[i];
        gameblockContainer.appendChild(box);
    }   
    let boxs = Array.from(document.querySelectorAll(".box"));
    let boxIcons =Array.from(document.querySelectorAll(".box i"));

    // used to allow only in first flip box
    timerFlag=true;

    boxsFlip(boxs,boxIcons);

}
createBoxs();



// select random index and swap between current and random index
// ====================================================================================
function shuffle(arr){
    let currentIndex = arr.length;
    while(currentIndex>0){
        let randomIndex = Math.floor(Math.random()*currentIndex);
        currentIndex--;
        [arr[currentIndex],arr[randomIndex] ] = [arr[randomIndex],arr[currentIndex]];
    }
    return arr;
}
// ====================================================================================












function boxsFlip(boxs,boxIcons){
    boxIcons.forEach((e)=>{
        e.addEventListener("click",function() {

            //able only when first block Flipped 
            if(timerFlag){
                // timer start
                startTimer();
                // lock timer flag 
                timerFlag=false;
            }

            // Add flip class
            e.classList.add("flipped");

            // increase number of moves
            moveValue.textContent++;

            // collect all flipped class
            let hasFilpped = boxIcons.filter((e)=>e.classList.contains("flipped"));

            if (hasFilpped.length === 2 ) {

                stopClicking ();

                if(hasFilpped[0].dataset.emoje === hasFilpped[1].dataset.emoje){

                    // increase num of matched numbers 
                    counterMatched++;

                    // add new value in matchValue
                    matchValue.textContent = `${counterMatched}/${matchSize}`;


                    // remove flipped  from both to avoid hasFlipped arr to collect them again  
                    hasFilpped[0].classList.remove("flipped");
                    hasFilpped[1].classList.remove("flipped");

                    
                    // Add matched class to make opacity of both =1
                    hasFilpped[0].classList.add("matched");
                    hasFilpped[1].classList.add("matched");

                    // to disable user to click again to matched class 
                    disableClickAgain(boxs,boxIcons);

                }

                else {
                    // both not matched => wait 1s and remove all flipped classes
                    setTimeout(function(){
                        hasFilpped[0].classList.remove("flipped");
                        hasFilpped[1].classList.remove("flipped");
                    },1000);
                }

            }
        // to get All finished


            // To check all finished
            isAllHasMatched(boxs);
        });
    })

}







function startTimer(){

    let stopTimer =setInterval(function() {

        if (clearTimerFlag ) {
            if(timerCounter !== 0){ 
                clearInterval(stopTimer)
                timerCounter=0;
            }
            clearTimerFlag=false;
        }

        else {
                timerCounter++;
                let mintues  = parseInt(timerCounter/60);
                let secondes = parseInt(timerCounter %60);

                if(secondes <=9){
                    timeValue.textContent=`${mintues}:0${secondes}`;
                }
                else if(secondes>=10 && secondes<60){
                    timeValue.textContent=`${mintues}:${secondes}`;
                }
        }

    },1000);
}















function stopClicking (){
    // add noClicking class to  gameblockContainer
    gameblockContainer.classList.add("noClicking");

    // after 1s noClicking will remove in both cases
    setTimeout(function(){
        gameblockContainer.classList.remove("noClicking")
    },1000);
}



function disableClickAgain(boxs,boxIcons){
    // to get all box classes
    boxIcons.forEach((e,i)=>{
        // to get only icons that matched
        if(e.classList.contains("matched")){
            // disableClickAgain to box
            boxs[i].classList.add("finished");
        }
    });
}


function isAllHasMatched(boxs){
        let allMatched = boxs.filter((e)=>e.classList.contains("finished"))
        if(allMatched.length/2 === matchSize){
            // to add highScoreValue
            if(highScoreValue.textContent === "0"){
                bestMove =+moveValue.textContent;
            }
            bestMove=Math.min(+moveValue.textContent,bestMove) ;
            highScoreValue.textContent= `${bestMove}`;


            // to appear gameEnd
            document.querySelector(".gameEnd").classList.remove("hidden");

            // to update gameEnd value
            let mintues  = parseInt(timerCounter/60);
            let secondes = parseInt(timerCounter %60);
                if(secondes <=9){
                    document.querySelector(".gameEnd div").innerHTML=`${moveValue.textContent} mvs, ${mintues}:0${secondes} t`;
                }
                else if(secondes>=10 && secondes<60){
                    document.querySelector(".gameEnd div").innerHTML=`${moveValue.textContent} mvs, ${mintues}:${secondes} t`;
                }
            
            clearTimerFlag=true;

        }
}












