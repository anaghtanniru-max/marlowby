// Phone menu: find the button and the link list
const menuButton = document.querySelector('.menu-toggle');
const navList = document.querySelector('#nav-list');

// Closes the menu (used by the Escape key)
if (menuButton && navList) {
    function closeMenu () {
        navList.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = 'Menu';
    }

    // Tap menu to open or close the link list
    menuButton.addEventListener('click', function () {
        navList.classList.toggle('open');
        const isOpen = navList.classList.contains('open');
        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.textContent = isOpen ? 'Close' : 'Menu';
    });

    // Press Escape to close the menu and return focus to the button
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navList.classList.contains('open')) {
            closeMenu();
            menuButton.focus();
        }
    });
}