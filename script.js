document.addEventListener("DOMContentLoaded", function() {
    const navLinks = document.querySelectorAll('.main-nav a');
    const pages = document.querySelectorAll('.page-content');

    function showPage(pageId) {
        pages.forEach(page => {
            page.style.display = 'none';
        });
        const activePage = document.querySelector(pageId);
        if (activePage) {
            activePage.style.display = 'block';
        }
    }
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetPageId = this.getAttribute('href');
            showPage(targetPageId);
        });
    });

    showPage('#home');
});