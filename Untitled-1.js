class // تفعيل التمرير السلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// رسالة عند التبرع
const donateForm = document.querySelector('form');
donateForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('شكراً لتبرعك! سنقوم بالتواصل معك قريباً.');
    donateForm.reset();
});

// قائمة الموبايل
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});
 {
    constructor(parameters) {
        
    }
}