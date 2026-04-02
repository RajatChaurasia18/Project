 let gameSeq=[];
 let userSeq =[];
 let colors=["red","yellow","green","purple"];
 let level=0;
 let started=false;
 let h2= document.querySelector("h2");
 document.addEventListener("keypress" , function(){
    if(started==false){
        console.log("game has started");
        started=true;
        levelUp();
    
    }});
     function levelUp(){
        userSeq=[];
        level++;
        h2.innerText=`Level: ${level}`;
        let randIdx=Math.floor(Math.random()*colors.length);
        let randColor=colors[randIdx];
        let randBtn=document.querySelector(`.${randColor}`);
        
        gameSeq.push(randColor);
        console.log(gameSeq);

        btnFlash(randBtn);
    }
     function btnFlash(btn){
    btn.classList.add("flash");

    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);
}
     
     function userFlash(btn){
        btn.classList.add("userFlash");
        setTimeout( function(){
           btn.classList.remove("userFlash");},250)
     }
           function checkAns(idx){
            
            if(userSeq[idx]==gameSeq[idx]){
                if(userSeq.length==gameSeq.length){
                    setTimeout(levelUp ,1000)
                console.log("matched")
            }}
            else {
                h2.innerHTML=`Game Over !!! <br> your score is : <b>${level}</b>`;
                reset();
            }
           }
         function btnPress (){
            console.log("button was pressed");
            let btn=this;
            userFlash(btn);
            userColor = btn.getAttribute("id");
            console.log(userColor);
            userSeq.push(userColor);
            checkAns(userSeq.length-1);
         }

     let btns = document.querySelectorAll(".btn");
     for(btn of btns){
        btn.addEventListener("click", btnPress);
     }
      function reset(){
        level=0;
        started=false;
        gameSeq=[];
        userSeq=[];
      }