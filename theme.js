let button=document.querySelectorAll(".button")
let body=document.body
button.forEach(function(button){
    // console.log(button);
    button.addEventListener('click',function(e){
        // console.log(e)
        console.log(e.target.id)
        if(e.target.id==='dark'){
            body.style.backgroundColor='black';
            body.style.color="white";
        }
        if(e.target.id==='light'){
            body.style.backgroundColor='white';
            body.style.color="black";
        }
        if(e.target.id==='green'){
            body.style.backgroundColor='green';
        }
        if(e.target.id==='blue'){
            body.style.backgroundColor='blue';
        }
    })
    

})


