// Phone menu: find the button and the link list
const menuButton = document.querySelector('.menu-toggle');
const navList = document.querySelector('#nav-list');

// Closes the menu (used by the Escape key)
if (menuButton && navList) {
    function closeMenu() {
        navList.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = 'Menu';
    }

    // Tap menu to open or close the link list
    menuButton.addEventListener('click', function () {
        navList.classList.toggle('open');
        const isOpen = navList.classList.contains('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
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

// Subscribe page: summary, gift note, validation, thank-you
const form = document.querySelector('#subscribe-form');

if (form) {
    form.noValidate = true;

    //Finding each element of the form and storing it as a variable in one central place

    // Fields
    const nameInput = document.querySelector('#name');
    const emailInput = document.querySelector('#email');
    const addressInput = document.querySelector('#address');
    const monthSelect = document.querySelector('#month');
    const giftNoteField = document.querySelector('#gift-note-field');
    const giftNote = document.querySelector('#gift-note');

    // Error Messages
    const nameError = document.querySelector('#name-error');
    const emailError = document.querySelector('#email-error');
    const addressError = document.querySelector('#address-error');
    const planError = document.querySelector('#plan-error');
    const monthError = document.querySelector('#month-error');
    const giftNoteError = document.querySelector('#gift-note-error');

    // Summary Boxes
    const summaryPlan = document.querySelector('#summary-plan');
    const summaryCity = document.querySelector('#summary-city');
    const summaryGift = document.querySelector('#summary-gift');
    const summaryShipping = document.querySelector('#summary-shipping');
    const summaryTotal = document.querySelector('#summary-total');
    const summaryBox = document.querySelector('.order-summary');

    // Thank You Info
    const thankYou = document.querySelector('#thank-you');
    const thankYouName = document.querySelector('#thank-you-name');
    const thankYouCity = document.querySelector('#thank-you-city');
    const thankYouEmail = document.querySelector('#thank-you-email');
    const subscribeIntro = document.querySelector('#subscribe-intro');

    function updateSummary() {
        const plan = form.querySelector('input[name="plan"]:checked');

        if (plan) {
            const price = Number(plan.dataset.price);
            const shipping = Number(plan.dataset.shipping);

            summaryPlan.textContent = plan.dataset.name;

            if (shipping === 0) {
                summaryShipping.textContent = 'Free';
            } else {
                summaryShipping.textContent = '$' + shipping;
            }

            summaryTotal.textContent = '$' + (price + shipping);
        }

        else {
            summaryPlan.textContent = 'Not selected';
            summaryShipping.textContent = '$0';
            summaryTotal.textContent = '$0';
        }

        const option = monthSelect.options[monthSelect.selectedIndex];
        summaryCity.textContent = option.dataset.city || 'Not selected';

        const gift = form.querySelector('input[name="gift"]:checked');
        summaryGift.textContent = gift.value === 'yes' ? 'Yes' : 'No';
    }

    function updateGiftNote() {
        const gift = form.querySelector('input[name="gift"]:checked');
        const isGift = gift.value === 'yes';

        giftNoteField.hidden = !isGift;

        if (!isGift) {
            clearError(giftNote, giftNoteError);
        }
    }

    function showError(input, errorEL, message) {
        errorEL.textContent = message;
        if (input) {
            input.setAttribute('aria-invalid', 'true');
        }
    }

    function clearError(input, errorEL) {
        errorEL.textContent = '';
        if (input) {
            input.removeAttribute('aria-invalid');
        }
    }

    function validateForm() {
        let isValid = true;
        let firstInvalid = null;

        if (nameInput.value.trim() === '') {
            showError(nameInput, nameError, 'Please enter your full name.');
            isValid = false;
            if (!firstInvalid) { firstInvalid = nameInput; }
        } else {
            clearError(nameInput, nameError);
        }

        if (emailInput.value.trim() === '') {
            showError(emailInput, emailError, 'Please enter your email address.');
            isValid = false;
            if (!firstInvalid) { firstInvalid = emailInput; }
        } else if (emailInput.validity.typeMismatch) {
            showError(emailInput, emailError, 'Enter an email like name@example.com.');
            isValid = false;
            if (!firstInvalid) { firstInvalid = emailInput; }
        } else {
            clearError(emailInput, emailError);
        }

        if (addressInput.value.trim() === '') {
            showError(addressInput, addressError, 'Please enter your shipping address.');
            isValid = false;
            if (!firstInvalid) { firstInvalid = addressInput; }
        } else {
            clearError(addressInput, addressError);
        }

        if (!form.querySelector('input[name="plan"]:checked')) {
            showError(null, planError, 'Please choose a plan.');
            isValid = false;
            if (!firstInvalid) { firstInvalid = form.querySelector('input[name="plan"]'); }
        } else {
            clearError(null, planError);
        }

        if (monthSelect.value === '') {
            showError(monthSelect, monthError, 'Please choose a start month.');
            isValid = false;
            if (!firstInvalid) { firstInvalid = monthSelect; }
        } else {
            clearError(monthSelect, monthError);
        }

        const isGift = form.querySelector('input[name="gift"]:checked').value === 'yes';
        if (isGift && giftNote.value.trim() === '') {
            showError(giftNote, giftNoteError, 'Add a gift message, or choose No.');
            isValid = false;
            if (!firstInvalid) { firstInvalid = giftNote; }
        } else {
            clearError(giftNote, giftNoteError);
        }

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return isValid;
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        thankYouName.textContent = nameInput.value.trim().split(' ')[0];
        thankYouCity.textContent = monthSelect.options[monthSelect.selectedIndex].dataset.city;
        thankYouEmail.textContent = emailInput.value.trim();

        form.hidden = true;
        summaryBox.hidden = true;
        subscribeIntro.hidden = true;
        thankYou.hidden = false;

        thankYou.focus();

        // Celebrate a completed signup (skipped for reduced-motion users)
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 120,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#16115E', '#FF653F', '#FFC85C', '#3730AA'],
                disableForReducedMotion: true
            });
        }
    });

    form.addEventListener('input', function (event) {
        const field = event.target;
        if (!field.id) { return; }

        const errorEl = document.querySelector('#' + field.id + '-error');
        if (errorEl && field.value.trim() !== '') {
            clearError(field, errorEl);
        }
    });

    form.addEventListener('change', function () {
        updateSummary();
        updateGiftNote();

        if (form.querySelector('input[name="plan"]:checked')) {
            clearError(null, planError);
        }

        if (monthSelect.value !== '') {
            clearError(monthSelect, monthError);
        }
    });

    const chosen = new URLSearchParams(window.location.search).get('plan');
    if (chosen) {
        form.querySelectorAll('input[name="plan"]').forEach(function (radio) {
            if (radio.value === chosen) {
                radio.checked = true;
            }
        });
    }

    updateSummary();
    updateGiftNote();
}

// Plans page: price toggle for per box and total
const priceToggle = document.querySelector('.price-toggle');

if (priceToggle) {
    priceToggle.hidden = false;
    const toggleButtons = priceToggle.querySelectorAll('.toggle-btn');
    const priceItems = document.querySelectorAll('[data-per-box]');

    toggleButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const view = button.dataset.view;

            toggleButtons.forEach(function (otherButton) {
                otherButton.setAttribute('aria-pressed', String(otherButton === button));
            });

            priceItems.forEach(function (item) {
                item.textContent = view === 'total' ? item.dataset.total : item.dataset.perBox;
            });
        });
    });
}

// Cities page: filter buttons and search
const cityControls = document.querySelector('.city-controls');

if (cityControls) {
    cityControls.hidden = false;
    const filterButtons = cityControls.querySelectorAll('.filter-btn');
    const searchInput = document.querySelector('#city-search');
    const cityItems = document.querySelectorAll('.city-card, .city-tile');
    const cityCount = document.querySelector('#city-count');
    const noResults = document.querySelector('#no-results');
    let activeRegion = 'all';

    if (cityCount) {
        cityCount.hidden = false;
    }

    function filterCities() {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        cityItems.forEach(function (item) {
            const matchesRegion = activeRegion === 'all' || item.dataset.region === activeRegion;
            const matchesSearch = item.dataset.name.toLowerCase().includes(query);
            item.hidden = !(matchesRegion && matchesSearch);
            if (matchesRegion && matchesSearch) {
                visibleCount++;
            }
        });

        if (cityCount) {
            const noun = visibleCount === 1 ? 'city' : 'cities';
            cityCount.textContent = 'Showing ' + visibleCount + ' of ' + cityItems.length + ' ' + noun;
        }

        noResults.hidden = visibleCount > 0;
    }

    filterCities();

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            activeRegion = button.dataset.region;

            filterButtons.forEach(function (otherButton) {
                otherButton.setAttribute('aria-pressed', String(otherButton === button));
            });

            filterCities();
        });
    });

    searchInput.addEventListener('input', filterCities);
}

// Subscribe page: pre-select Gift = Yes when ?gift=yes is in the URL
const giftYesRadio = document.querySelector('#subscribe-form input[name="gift"][value="yes"]');

if (giftYesRadio) {
    const isGiftParam = new URLSearchParams(window.location.search).get('gift') === 'yes';
    if (isGiftParam) {
        giftYesRadio.checked = true;
        // Trigger the form's existing change handler to reveal the gift note and update summary
        giftYesRadio.dispatchEvent(new Event('change', { bubbles: true }));
    }
}