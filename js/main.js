let navList = document.querySelector('#navlist');
let menu = document.querySelector('#menu');

menu.addEventListener('click',function () {
  menu.querySelector('#on').classList.toggle('hidden');
  menu.querySelector('#close').classList.toggle('hidden');
  navList.classList.toggle('hidden');
  navList.classList.toggle('bg-white');
});

// ====== Shrinking Navbar ====== 
const navbar = document.querySelector('nav');

window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    if (document.body.scrollTop > 90 || document.documentElement.scrollTop > 90) {
        navbar.classList.add('py-5');
        navbar.classList.remove('py-10');
        navbar.classList.add('bg-black/10');
        navbar.classList.add('backdrop-blur-md');
    } else {
        navbar.classList.add('py-10');
        navbar.classList.remove('py-5');
        navbar.classList.remove('bg-black/10');
        navbar.classList.remove('backdrop-blur-md');
    }
}


 var swiper = new Swiper(".mySwiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      keyboard: {
        enabled: true,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });