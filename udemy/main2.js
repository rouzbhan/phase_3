document.addEventListener('DOMContentLoaded',function(){

for (let i = 0; i < document.getElementsByClassName('recipe').length; i++) {
    document.getElementsByClassName('recipe')[i].addEventListener('click', function () {
        window.location.href = 'recipeDetails.html'
    })
}
for (let i = 0; i < document.getElementsByClassName('suggestion').length; i++) {
    document.getElementsByClassName('suggestion')[i].addEventListener('click', function () {
        window.location.href = 'recipeDetails.html'
    })
}
const suggestionsLayout = document.getElementById('suggestions-layout');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function moveLeft() {

    const lastChild = suggestionsLayout.children[suggestionsLayout.children.length - 1];
    suggestionsLayout.insertBefore(lastChild, suggestionsLayout.children[0]);

}

function moveRight() {
    const firstChild = suggestionsLayout.children[0];
    suggestionsLayout.appendChild(firstChild);

}

prevBtn.onclick = moveRight;

nextBtn.onclick = moveLeft;
});