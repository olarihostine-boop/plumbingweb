document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const contactForm = document.querySelector('.contact-form');

    // Sticky Header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.padding = '0';
            header.style.backgroundColor = '#fff';
        }
    });

    // Simple Form Validation Feedback
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Since it's a mailto form, we just provide a brief visual feedback
            // In a real app, this would be an AJAX call
            console.log('Form submitted via mailto');
        });
    }

    // Smooth Scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
