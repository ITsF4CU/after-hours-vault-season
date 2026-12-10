document.addEventListener('DOMContentLoaded', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const blocks = document.querySelectorAll('.faq-description, .line');
    const items = document.querySelectorAll('.faq-question-accordion .accordion-item');
    const targets = [...blocks, ...items];

    blocks.forEach(el => el.classList.add('reveal'));
    items.forEach((el, i) => {
        el.style.setProperty('--reveal-delay', `${0.2 + i * 0.5}s`);
        el.classList.add('reveal');
    });

    if (!('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    targets.forEach(el => observer.observe(el));
});
