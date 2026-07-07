document.addEventListener('DOMContentLoaded',function(){
     let num1 = 0;
    let num2 = 0;
    let num3 = 0;
    
    for (let i = 0; i < document.getElementsByClassName('tasty-recipe').length; i++) {
        document.getElementsByClassName('tasty-recipe')[i].addEventListener('click', function () {
            window.location.href = 'recipeDetails.html'
        })
    }

    document.addEventListener('DOMContentLoaded', function () {
        let elems = document.querySelectorAll('.article-and-img')
        const container = document.getElementById('articles-and-asides');
        const newElement = document.createElement('section');
        newElement.classList.add('article-and-img');
        elems[1].replaceWith(elems[2]);
        let asides = document.getElementById('tasty-recipe-and-img')
        asides.style.margin = '10px !important';


    });

    const btn1 = document.getElementById('btn1');
    const btn2 = document.querySelector('#buttons .button:nth-child(2)');
    const btn3 = document.querySelector('#buttons .button:nth-child(3)');
    const buttons123 = [btn1, btn2, btn3];

    function removeSelectedFromButtons() {
        buttons123.forEach(button => {
                button.classList.remove('selected');
            
        });
    }

    function selectButton(button) {
        removeSelectedFromButtons();
        if (button) {
            button.classList.add('selected');
        }
    }
    let temp = {
        "title": document.querySelectorAll('.article-and-img header h3')[0].textContent,
        "img": document.getElementsByTagName("img")[3].src,
        "author-img": document.getElementsByClassName('footer-img')[0].src,
        "author": document.querySelectorAll('.article-author')[0].textContent,
        "date": document.querySelectorAll('.date')[0].textContent
    }
    let temp2 = {
        "title": document.querySelectorAll('.article-and-img header h3')[2].textContent,
        "img": document.getElementsByTagName("img")[7].src,
        "author-img": document.getElementsByClassName('footer-img')[2].src,
        "author": document.querySelectorAll('.article-author')[2].textContent,
        "date": document.querySelectorAll('.date')[2].textContent
    }
    let temp3 = {
        "title": document.querySelectorAll('.article-and-img header h3')[3].textContent,
        "img": document.getElementsByTagName("img")[9].src,
        "author-img": document.getElementsByClassName('footer-img')[3].src,
        "author": document.querySelectorAll('.article-author')[3].textContent,
        "date": document.querySelectorAll('.date')[3].textContent
    }
    let temp4 = {
        "title": document.querySelectorAll('.article-and-img header h3')[4].textContent,
        "img": document.getElementsByTagName("img")[11].src,
        "author-img": document.getElementsByClassName('footer-img')[4].src,
        "author": document.querySelectorAll('.article-author')[4].textContent,
        "date": document.querySelectorAll('.date')[4].textContent
    }
    let temp5 = {
        "title": document.querySelectorAll('.article-and-img header h3')[5].textContent,
        "img": document.getElementsByTagName("img")[13].src,
        "author-img": document.getElementsByClassName('footer-img')[5].src,
        "author": document.querySelectorAll('.article-author')[5].textContent,
        "date": document.querySelectorAll('.date')[5].textContent
    }
    function revert() {
        document.querySelectorAll('.article-and-img header h3')[0].textContent = temp.title
        document.querySelectorAll('.article-and-img > img')[0].src = temp.img
        document.querySelectorAll('.footer-img')[0].src = temp['author-img']
        document.querySelectorAll('.article-author')[0].textContent = temp.author
        document.querySelectorAll('.date')[0].textContent = temp.date
        document.querySelectorAll('.article-and-img header h3')[1].textContent = temp2.title
        document.querySelectorAll('.article-and-img > img')[1].src = temp2.img
        document.querySelectorAll('.footer-img')[1].src = temp2['author-img']
        document.querySelectorAll('.article-author')[1].textContent = temp2.author
        document.querySelectorAll('.date')[1].textContent = temp2.date
        document.querySelectorAll('.article-and-img header h3')[2].textContent = temp3.title
        document.querySelectorAll('.article-and-img > img')[2].src = temp3.img
        document.querySelectorAll('.footer-img')[2].src = temp3['author-img']
        document.querySelectorAll('.article-author')[2].textContent = temp3.author
        document.querySelectorAll('.date')[2].textContent = temp3.date

        document.querySelectorAll('.article-and-img header h3')[3].textContent = temp4.title
        document.querySelectorAll('.article-and-img > img')[3].src = temp4.img
        document.querySelectorAll('.footer-img')[3].src = temp4['author-img']
        document.querySelectorAll('.article-author')[3].textContent = temp4.author
        document.querySelectorAll('.date')[3].textContent = temp4.date

        document.querySelectorAll('.article-and-img header h3')[4].textContent = temp5.title
        document.querySelectorAll('.article-and-img > img')[4].src = temp5.img
        document.querySelectorAll('.footer-img')[4].src = temp5['author-img']
        document.querySelectorAll('.article-author')[4].textContent = temp5.author
        document.querySelectorAll('.date')[4].textContent = temp5.date
    }

    // اضافه کردن رویداد کلیک به دکمه‌های ۱، ۲ و ۳
    if (btn1) {
        btn1.addEventListener('click', function () {
            selectButton(btn1);
            if (num1 == 0) {
                        let articles = document.querySelectorAll('.article-and-img')

                for (let i = 0; i < 5; i++) {
                articles[i].style.visibility = 'visible';
            }
                num2 = 0;
                num3 = 0;
                revert()
                num1++;
            }
            if (document.getElementById('search-box').value != ''){
                search()
            }


        });
        document.getElementById('search-button').addEventListener('click',function(e){
            e.preventDefault();
        })








    }
    function search(){
        if(btn1.classList.contains('selected')){
                revert()
            }
            else if (btn2.classList.contains('selected')){
                revert()
                document.querySelectorAll('.article-and-img header h3')[0].textContent = document.querySelectorAll('.article-and-img header h3')[4].textContent
                document.querySelectorAll('.article-and-img > img')[0].src = document.querySelectorAll('.article-and-img > img')[4].src
                document.querySelectorAll('.footer-img')[0].src = document.querySelectorAll('.footer-img')[4].src
                document.querySelectorAll('.article-author')[0].textContent = document.querySelectorAll('.article-author')[4].textContent
                document.querySelectorAll('.date')[0].textContent = document.querySelectorAll('.date')[4].textContent

                document.querySelectorAll('.article-and-img header h3')[4].textContent = temp.title
                document.querySelectorAll('.article-and-img > img')[4].src = temp.img
                document.querySelectorAll('.footer-img')[4].src = temp['author-img']
                document.querySelectorAll('.article-author')[4].textContent = temp.author
                document.querySelectorAll('.date')[4].textContent = temp.date


                document.querySelectorAll('.article-and-img header h3')[1].textContent = document.querySelectorAll('.article-and-img header h3')[3].textContent
                document.querySelectorAll('.article-and-img > img')[1].src = document.querySelectorAll('.article-and-img > img')[3].src
                document.querySelectorAll('.footer-img')[1].src = document.querySelectorAll('.footer-img')[3].src
                document.querySelectorAll('.article-author')[1].textContent = document.querySelectorAll('.article-author')[3].textContent
                document.querySelectorAll('.date')[1].textContent = document.querySelectorAll('.date')[3].textContent

                document.querySelectorAll('.article-and-img header h3')[3].textContent = temp2.title
                document.querySelectorAll('.article-and-img > img')[3].src = temp2.img
                document.querySelectorAll('.footer-img')[3].src = temp2['author-img']
                document.querySelectorAll('.article-author')[3].textContent = temp2.author
                document.querySelectorAll('.date')[3].textContent = temp2.date
            }
            else if(btn3.classList.contains('selected')){
                revert()
                document.querySelectorAll('.article-and-img header h3')[0].textContent = document.querySelectorAll('.article-and-img header h3')[2].textContent
                document.querySelectorAll('.article-and-img > img')[0].src = document.querySelectorAll('.article-and-img > img')[2].src
                document.querySelectorAll('.footer-img')[0].src = document.querySelectorAll('.footer-img')[2].src
                document.querySelectorAll('.article-author')[0].textContent = document.querySelectorAll('.article-author')[2].textContent
                document.querySelectorAll('.date')[0].textContent = document.querySelectorAll('.date')[2].textContent

                document.querySelectorAll('.article-and-img header h3')[2].textContent = temp.title
                document.querySelectorAll('.article-and-img > img')[2].src = temp.img
                document.querySelectorAll('.footer-img')[2].src = temp['author-img']
                document.querySelectorAll('.article-author')[2].textContent = temp.author
                document.querySelectorAll('.date')[2].textContent = temp.date


                document.querySelectorAll('.article-and-img header h3')[3].textContent = document.querySelectorAll('.article-and-img header h3')[4].textContent
                document.querySelectorAll('.article-and-img > img')[3].src = document.querySelectorAll('.article-and-img > img')[4].src
                document.querySelectorAll('.footer-img')[3].src = document.querySelectorAll('.footer-img')[4].src
                document.querySelectorAll('.article-author')[3].textContent = document.querySelectorAll('.article-author')[4].textContent
                document.querySelectorAll('.date')[3].textContent = document.querySelectorAll('.date')[4].textContent

                document.querySelectorAll('.article-and-img header h3')[4].textContent = temp3.title
                document.querySelectorAll('.article-and-img > img')[4].src = temp3.img
                document.querySelectorAll('.footer-img')[4].src = temp3['author-img']
                document.querySelectorAll('.article-author')[4].textContent = temp3.author
                document.querySelectorAll('.date')[4].textContent = temp3.date
            }
        let articles = document.querySelectorAll('.article-and-img')

        let query = document.getElementById('search-box').value
                if (query == '') {
            for (let i = 0; i < 5; i++) {
                articles[i].style.visibility = 'visible';
            }
            if(btn1.classList.contains('selected')){
                revert()
            }
            else if (btn2.classList.contains('selected')){
                revert()
                document.querySelectorAll('.article-and-img header h3')[0].textContent = document.querySelectorAll('.article-and-img header h3')[4].textContent
                document.querySelectorAll('.article-and-img > img')[0].src = document.querySelectorAll('.article-and-img > img')[4].src
                document.querySelectorAll('.footer-img')[0].src = document.querySelectorAll('.footer-img')[4].src
                document.querySelectorAll('.article-author')[0].textContent = document.querySelectorAll('.article-author')[4].textContent
                document.querySelectorAll('.date')[0].textContent = document.querySelectorAll('.date')[4].textContent

                document.querySelectorAll('.article-and-img header h3')[4].textContent = temp.title
                document.querySelectorAll('.article-and-img > img')[4].src = temp.img
                document.querySelectorAll('.footer-img')[4].src = temp['author-img']
                document.querySelectorAll('.article-author')[4].textContent = temp.author
                document.querySelectorAll('.date')[4].textContent = temp.date


                document.querySelectorAll('.article-and-img header h3')[1].textContent = document.querySelectorAll('.article-and-img header h3')[3].textContent
                document.querySelectorAll('.article-and-img > img')[1].src = document.querySelectorAll('.article-and-img > img')[3].src
                document.querySelectorAll('.footer-img')[1].src = document.querySelectorAll('.footer-img')[3].src
                document.querySelectorAll('.article-author')[1].textContent = document.querySelectorAll('.article-author')[3].textContent
                document.querySelectorAll('.date')[1].textContent = document.querySelectorAll('.date')[3].textContent

                document.querySelectorAll('.article-and-img header h3')[3].textContent = temp2.title
                document.querySelectorAll('.article-and-img > img')[3].src = temp2.img
                document.querySelectorAll('.footer-img')[3].src = temp2['author-img']
                document.querySelectorAll('.article-author')[3].textContent = temp2.author
                document.querySelectorAll('.date')[3].textContent = temp2.date
            }
            else if(btn3.classList.contains('selected')){
                revert()
                document.querySelectorAll('.article-and-img header h3')[0].textContent = document.querySelectorAll('.article-and-img header h3')[2].textContent
                document.querySelectorAll('.article-and-img > img')[0].src = document.querySelectorAll('.article-and-img > img')[2].src
                document.querySelectorAll('.footer-img')[0].src = document.querySelectorAll('.footer-img')[2].src
                document.querySelectorAll('.article-author')[0].textContent = document.querySelectorAll('.article-author')[2].textContent
                document.querySelectorAll('.date')[0].textContent = document.querySelectorAll('.date')[2].textContent

                document.querySelectorAll('.article-and-img header h3')[2].textContent = temp.title
                document.querySelectorAll('.article-and-img > img')[2].src = temp.img
                document.querySelectorAll('.footer-img')[2].src = temp['author-img']
                document.querySelectorAll('.article-author')[2].textContent = temp.author
                document.querySelectorAll('.date')[2].textContent = temp.date


                document.querySelectorAll('.article-and-img header h3')[3].textContent = document.querySelectorAll('.article-and-img header h3')[4].textContent
                document.querySelectorAll('.article-and-img > img')[3].src = document.querySelectorAll('.article-and-img > img')[4].src
                document.querySelectorAll('.footer-img')[3].src = document.querySelectorAll('.footer-img')[4].src
                document.querySelectorAll('.article-author')[3].textContent = document.querySelectorAll('.article-author')[4].textContent
                document.querySelectorAll('.date')[3].textContent = document.querySelectorAll('.date')[4].textContent

                document.querySelectorAll('.article-and-img header h3')[4].textContent = temp3.title
                document.querySelectorAll('.article-and-img > img')[4].src = temp3.img
                document.querySelectorAll('.footer-img')[4].src = temp3['author-img']
                document.querySelectorAll('.article-author')[4].textContent = temp3.author
                document.querySelectorAll('.date')[4].textContent = temp3.date
            }

            return
        }
        let counter = 0;
        let found = null
        let arr = []

        for (let i = 0; i < 5; i++) {
            articles[i].style.visibility = 'hidden';
        }
        for (let i = 0; i < 5; i++) {
            if (document.querySelectorAll('.article header h3')[i].textContent.trim().toLowerCase().includes(query.toLowerCase())) {
                articles[counter].style.visibility = 'visible';
                document.querySelectorAll('.article-and-img header h3')[counter].textContent = articles[i].children[1].children[0].children[0].textContent
                document.querySelectorAll('.article-and-img > img')[counter].src = articles[i].children[0].src
                document.querySelectorAll('.footer-img')[counter] = articles[i].children[1].children[2].children[0].src
                document.querySelectorAll('.article-author')[counter].textContent = articles[i].children[1].children[2].children[1].textContent
                document.querySelectorAll('.date')[counter].textContent = temp5.date
                counter++;
            }
        }
    }
    document.getElementById('search-box').addEventListener('keyup', function (e) {
        search()








    })




        btn2.addEventListener('click', function () {
            selectButton(btn2);
            if (num2 == 0) {
                let articles = document.querySelectorAll('.article-and-img')

                for (let i = 0; i < 5; i++) {
                articles[i].style.visibility = 'visible';
                }
                revert()
                num1 = 0;
                num3 = 0;

                document.querySelectorAll('.article-and-img header h3')[0].textContent = document.querySelectorAll('.article-and-img header h3')[4].textContent
                document.querySelectorAll('.article-and-img > img')[0].src = document.querySelectorAll('.article-and-img > img')[4].src
                document.querySelectorAll('.footer-img')[0].src = document.querySelectorAll('.footer-img')[4].src
                document.querySelectorAll('.article-author')[0].textContent = document.querySelectorAll('.article-author')[4].textContent
                document.querySelectorAll('.date')[0].textContent = document.querySelectorAll('.date')[4].textContent

                document.querySelectorAll('.article-and-img header h3')[4].textContent = temp.title
                document.querySelectorAll('.article-and-img > img')[4].src = temp.img
                document.querySelectorAll('.footer-img')[4].src = temp['author-img']
                document.querySelectorAll('.article-author')[4].textContent = temp.author
                document.querySelectorAll('.date')[4].textContent = temp.date


                document.querySelectorAll('.article-and-img header h3')[1].textContent = document.querySelectorAll('.article-and-img header h3')[3].textContent
                document.querySelectorAll('.article-and-img > img')[1].src = document.querySelectorAll('.article-and-img > img')[3].src
                document.querySelectorAll('.footer-img')[1].src = document.querySelectorAll('.footer-img')[3].src
                document.querySelectorAll('.article-author')[1].textContent = document.querySelectorAll('.article-author')[3].textContent
                document.querySelectorAll('.date')[1].textContent = document.querySelectorAll('.date')[3].textContent

                document.querySelectorAll('.article-and-img header h3')[3].textContent = temp2.title
                document.querySelectorAll('.article-and-img > img')[3].src = temp2.img
                document.querySelectorAll('.footer-img')[3].src = temp2['author-img']
                document.querySelectorAll('.article-author')[3].textContent = temp2.author
                document.querySelectorAll('.date')[3].textContent = temp2.date


                num2++;
            }
            if (document.getElementById('search-box').value != ''){
                search()
            }
        });
    

        btn3.addEventListener('click', function () {
            selectButton(btn3);
            if (num3 == 0) {
                let articles = document.querySelectorAll('.article-and-img')

                for (let i = 0; i < 5; i++) {
                articles[i].style.visibility = 'visible';}
                revert()
                num1 = 0;
                num2 = 0;
                document.querySelectorAll('.article-and-img header h3')[0].textContent = document.querySelectorAll('.article-and-img header h3')[2].textContent
                document.querySelectorAll('.article-and-img > img')[0].src = document.querySelectorAll('.article-and-img > img')[2].src
                document.querySelectorAll('.footer-img')[0].src = document.querySelectorAll('.footer-img')[2].src
                document.querySelectorAll('.article-author')[0].textContent = document.querySelectorAll('.article-author')[2].textContent
                document.querySelectorAll('.date')[0].textContent = document.querySelectorAll('.date')[2].textContent

                document.querySelectorAll('.article-and-img header h3')[2].textContent = temp.title
                document.querySelectorAll('.article-and-img > img')[2].src = temp.img
                document.querySelectorAll('.footer-img')[2].src = temp['author-img']
                document.querySelectorAll('.article-author')[2].textContent = temp.author
                document.querySelectorAll('.date')[2].textContent = temp.date


                document.querySelectorAll('.article-and-img header h3')[3].textContent = document.querySelectorAll('.article-and-img header h3')[4].textContent
                document.querySelectorAll('.article-and-img > img')[3].src = document.querySelectorAll('.article-and-img > img')[4].src
                document.querySelectorAll('.footer-img')[3].src = document.querySelectorAll('.footer-img')[4].src
                document.querySelectorAll('.article-author')[3].textContent = document.querySelectorAll('.article-author')[4].textContent
                document.querySelectorAll('.date')[3].textContent = document.querySelectorAll('.date')[4].textContent

                document.querySelectorAll('.article-and-img header h3')[4].textContent = temp3.title
                document.querySelectorAll('.article-and-img > img')[4].src = temp3.img
                document.querySelectorAll('.footer-img')[4].src = temp3['author-img']
                document.querySelectorAll('.article-author')[4].textContent = temp3.author
                document.querySelectorAll('.date')[4].textContent = temp3.date
                num3++;
            }
            if (document.getElementById('search-box').value != ''){
                search()
            }

        });
    

        btn1.classList.add('selected');
})