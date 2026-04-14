// Initialize Menu Swiper
const menuSwiper = new Swiper('.menu-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: { delay: 4000 },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});


// Add to Cart Animation
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        this.innerHTML = '<i class="fas fa-check"></i> Added';
        this.style.background = '#2ed573';
        this.style.color = '#fff';
        this.style.borderColor = '#2ed573';
        
        setTimeout(() => {
            this.innerHTML = 'Add to Cart';
            this.style.background = 'transparent';
            this.style.color = '#ff4757';
            this.style.borderColor = '#ff4757';
        }, 2000);
    });
});

// Simple Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '70px';
    nav.style.left = '0';
    nav.style.width = '100%';
    nav.style.background = '#fff';
    nav.style.padding = '20px';
});