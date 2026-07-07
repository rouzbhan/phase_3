document.addEventListener('DOMContentLoaded',function(){
    for(let i=0; i < document.getElementsByClassName('simple-recipe').length; i++){
        document.getElementsByClassName('simple-recipe')[i].addEventListener('click',function(){
            window.location.href='recipeDetails.html'
        })
    }
    for(let i=0; i < document.getElementsByClassName('suggestion').length; i++){
        document.getElementsByClassName('suggestion')[i].addEventListener('click',function(){
            window.location.href='recipeDetails.html'
        })
    }
});