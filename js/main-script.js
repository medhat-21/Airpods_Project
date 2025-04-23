document.addEventListener('DOMContentLoaded', () => {
    // التأكد إن الـ JavaScript تحمّل
    console.log('JavaScript loaded');

    // زر الهامبرغر
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar-ul');
    
    if (hamburger && navbar) {
        console.log('Hamburger found:', hamburger);
        hamburger.addEventListener('click', () => {
            navbar.classList.toggle('active');
            console.log('Navbar toggled:', navbar.classList.contains('active') ? 'Open' : 'Closed');
        });
    } else {
        console.error('Hamburger or navbar not found:', { hamburger, navbar });
    }

    // تأثيرات اللمس للناف لينكس
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('touchstart', () => {
            link.classList.add('hovered');
            setTimeout(() => link.classList.remove('hovered'), 300);
        });
    });

});