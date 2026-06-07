const pageTopBtn = document.getElementById('page-top');
window.addEventListener('scroll',()=>{
    const scrollValue = window.scrollY;
    const fvHeight = window.innerHeight;
    if (scrollValue > fvHeight) {
        pageTopBtn.classList.add('is-show');
    }else{
        pageTopBtn.classList.remove('is-show');
    }
});