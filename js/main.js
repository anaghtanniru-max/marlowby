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

// Home page: interactive hero box previewer (uses real Marlowby cities)
const cityTabs = document.querySelector('.city-tabs');

if (cityTabs) {
    cityTabs.hidden = false;
    const boxCities = {
        albuquerque: {
            badge: 'January Box · Albuquerque, NM',
            title: 'Albuquerque, New Mexico',
            items: 'Green chile salsa, blue corn pancake mix, and a handmade clay dish.',
            alt: 'An open Marlowby box filled with local goods from Albuquerque, New Mexico'
        },
        lafayette: {
            badge: 'February Box · Lafayette, LA',
            title: 'Lafayette, Louisiana',
            items: 'Cajun spice blend, small-batch pralines, and a zydeco playlist.',
            alt: 'An open Marlowby box filled with local goods from Lafayette, Louisiana'
        },
        boise: {
            badge: 'March Box · Boise, ID',
            title: 'Boise, Idaho',
            items: 'Basque chorizo seasoning, wild huckleberry jam, and Idaho potato chips.',
            alt: 'An open Marlowby box filled with local goods from Boise, Idaho'
        }
    };

    const tabButtons = cityTabs.querySelectorAll('.city-tab');
    const badgeEl = document.querySelector('#box-badge');
    const titleEl = document.querySelector('#box-title');
    const itemsEl = document.querySelector('#box-items');
    const imageEl = document.querySelector('#box-image');

    tabButtons.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabButtons.forEach(function (otherTab) {
                const isSelected = otherTab === tab;
                otherTab.classList.toggle('active', isSelected);
                otherTab.setAttribute('aria-selected', String(isSelected));
            });

            const data = boxCities[tab.dataset.city];
            if (!data) { return; }
            badgeEl.textContent = data.badge;
            titleEl.textContent = data.title;
            itemsEl.textContent = data.items;
            imageEl.setAttribute('aria-label', data.alt);
        });
    });
}

// Home page: live countdown to the 1st of next month
const countdownEl = document.querySelector('#ship-countdown');

if (countdownEl) {
    function updateShippingCountdown() {
        const now = new Date();
        const nextFirst = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        const diff = nextFirst - now;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);

        countdownEl.textContent = 'next in ' + days + 'd ' + hours + 'h ' + mins + 'm';
    }

    countdownEl.hidden = false;
    updateShippingCountdown();
    setInterval(updateShippingCountdown, 60000);
}

// Plans page: "Sending as a gift?" toggle appends &gift=yes to plan links
const planGiftToggle = document.querySelector('#plan-gift-toggle');

if (planGiftToggle) {
    const giftToggleWrap = document.querySelector('.gift-toggle-wrap');
    const planButtons = document.querySelectorAll('.plan-grid .plan-card .button');

    if (giftToggleWrap) {
        giftToggleWrap.hidden = false;
    }

    planButtons.forEach(function (btn) {
        btn.dataset.baseHref = btn.getAttribute('href');
    });

    planGiftToggle.addEventListener('change', function () {
        const isGift = planGiftToggle.checked;
        planButtons.forEach(function (btn) {
            btn.setAttribute('href', isGift ? btn.dataset.baseHref + '&gift=yes' : btn.dataset.baseHref);
        });
    });
}

// Cities page: "Find Your City Box Vibe" 3-question quiz with localStorage state
const vibeQuiz = document.querySelector('#vibe-quiz');

if (vibeQuiz) {
    vibeQuiz.hidden = false;
    const answers = {};
    const quizButtons = vibeQuiz.querySelectorAll('.quiz-option');
    const quizResult = document.querySelector('#quiz-result');
    const quizMatch = document.querySelector('#quiz-match');
    const quizReason = document.querySelector('#quiz-reason');
    const quizCta = document.querySelector('#quiz-cta');

    function getMatch(picks) {
        if (picks.vibe === 'southwest' || (picks.flavor === 'spicy' && picks.favorite === 'craft')) {
            return {
                month: '2027-01',
                city: 'Albuquerque, New Mexico (January Box)',
                reason: 'Green chile salsa, blue corn pancake mix, and a handmade clay dish from Cottonwood Clay Studio.',
                note: 'City Box Vibe: ' + picks.flavor + ', ' + picks.favorite
            };
        }
        if (picks.flavor === 'spicy') {
            return {
                month: '2027-03',
                city: 'Boise, Idaho (March Box)',
                reason: 'Basque chorizo seasoning from Lauburu Kitchen, wild huckleberry jam, and Idaho potato chips.',
                note: 'City Box Vibe: ' + picks.flavor + ', ' + picks.favorite
            };
        }
        if (picks.favorite === 'pantry') {
            return {
                month: '2027-04',
                city: 'Modesto, California (April Box)',
                reason: 'Small-batch almond butter and dried fruit from Blossom Row Orchards plus cheese crackers.',
                note: 'City Box Vibe: ' + picks.flavor + ', ' + picks.favorite
            };
        }
        return {
            month: '2027-02',
            city: 'Lafayette, Louisiana (February Box)',
            reason: 'Cajun spice blend, small-batch pralines from Bayou Bell Kitchen, and a zydeco playlist.',
            note: 'City Box Vibe: ' + picks.flavor + ', ' + picks.favorite
        };
    }

    quizButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const q = btn.dataset.q;
            answers[q] = btn.dataset.val;

            vibeQuiz.querySelectorAll('.quiz-option[data-q="' + q + '"]').forEach(function (other) {
                other.setAttribute('aria-pressed', String(other === btn));
            });

            if (answers.flavor && answers.favorite && answers.vibe) {
                const match = getMatch(answers);
                quizMatch.textContent = 'Your match: ' + match.city;
                quizReason.textContent = match.reason;
                quizCta.setAttribute('href', 'subscribe.html?month=' + match.month);
                quizResult.hidden = false;

                try {
                    localStorage.setItem('marlowbyVibe', JSON.stringify(match));
                } catch (e) {
                    // Ignore storage errors in private mode
                }
            }
        });
    });
}

// Subscribe page: restore saved City Box Vibe from URL or localStorage
const subscribeMonthSelect = document.querySelector('#subscribe-form #month');

if (subscribeMonthSelect) {
    const urlMonth = new URLSearchParams(window.location.search).get('month');
    let savedVibe = null;
    try {
        const raw = localStorage.getItem('marlowbyVibe');
        if (raw) { savedVibe = JSON.parse(raw); }
    } catch (e) {
        savedVibe = null;
    }

    const targetMonth = urlMonth || (savedVibe && savedVibe.month);
    if (targetMonth && subscribeMonthSelect.value === '') {
        Array.from(subscribeMonthSelect.options).forEach(function (opt) {
            if (opt.value === targetMonth) {
                subscribeMonthSelect.value = targetMonth;
                subscribeMonthSelect.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
    }

    const noteField = document.querySelector('#subscribe-form #note');
    if (noteField && savedVibe && savedVibe.note && noteField.value.trim() === '') {
        noteField.value = savedVibe.note;
    }
}