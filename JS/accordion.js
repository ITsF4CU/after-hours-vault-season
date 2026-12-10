const setContentHeight = (content, isOpen) => {
    content.style.maxHeight = isOpen ? `${content.scrollHeight}px` : '0px';
};

document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.closest('.accordion-item');
        const content = item.querySelector('.accordion-content');
        const willOpen = !item.classList.contains('active');

        document.querySelectorAll('.accordion-item.active').forEach(other => {
            if (other === item) return;
            other.classList.remove('active');
            other.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
            setContentHeight(other.querySelector('.accordion-content'), false);
        });

        item.classList.toggle('active', willOpen);
        button.setAttribute('aria-expanded', String(willOpen));
        setContentHeight(content, willOpen);
    });
});

window.addEventListener('resize', () => {
    document.querySelectorAll('.accordion-item.active').forEach(item => {
        setContentHeight(item.querySelector('.accordion-content'), true);
    });
});
