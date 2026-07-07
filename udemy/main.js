 function viewRecipes(){
        window.location.href = 'blogList.html'
    }
    function home(){
        window.location.href='homePage.html'
    }
    function recipes(){
        window.location.href='recipes.html'
    }
    function blogList(){
        window.location.href='blogList.html'

    }
    function contact(){
        window.location.href='contact.html'
    }
    function aboutUs(){
        window.location.href='aboutUs.html'
    }
    document.addEventListener('DOMContentLoaded',function(){
        const hamburger = document.getElementById('hamburgerBtn');
        const navBar = document.getElementById('nav-bar');

        hamburger.addEventListener('click', function() {
            navBar.classList.toggle('active');
            this.classList.toggle('open');
            this.style.left="100px !important";
        });

        // بستن منو با کلیک روی هر آیتم
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    navBar.classList.remove('active');
                }
            });
        });

        // در صورت تغییر اندازه صفحه به دسکتاپ
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navBar.classList.remove('active');
            }
        });
    })
    