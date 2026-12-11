const menuButton = document.querySelector('.menu-toggle');
const navList = document.querySelector('#nav-list');

if (menuButton && navList) {
    menuButton.addEventListener('click', function () {
        navList.classList.toggle('open');
        const isOpen = navList.classList.contains('open');
        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.textContent = isOpen ? 'Close' : 'Menu';
    });
}