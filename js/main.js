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

        document.querySelectorAll('#us-route-map .map-pin').forEach(function (pin) {
            const pinRegion = pin.dataset.region;
            pin.classList.toggle('is-dimmed', activeRegion !== 'all' && pinRegion !== activeRegion);
        });
        document.querySelectorAll('#us-route-map .us-state').forEach(function (stateEl) {
            const stateRegion = stateEl.dataset.region;
            stateEl.classList.toggle('is-dimmed', activeRegion !== 'all' && stateRegion !== activeRegion);
        });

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

// Subscribe page: pre-select Gift = Yes when ?gift=yes or ?gift=true is in the URL
const giftYesRadio = document.querySelector('#subscribe-form input[name="gift"][value="yes"]');

if (giftYesRadio) {
    const giftParam = new URLSearchParams(window.location.search).get('gift');
    if (giftParam === 'yes' || giftParam === 'true') {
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
            src: 'images/city-art/city-albuquerque.png',
            alt: 'Illustration of Albuquerque, New Mexico with a hot air balloon, adobe dunes, and a chile market',
            caption: 'Handmade illustration of Albuquerque featuring a hot air balloon over desert dunes, Zia sun symbols, and a chile market stand.'
        },
        lafayette: {
            badge: 'February Box · Lafayette, LA',
            title: 'Lafayette, Louisiana',
            items: 'Cajun spice blend, small-batch pralines, and a zydeco playlist.',
            src: 'images/city-art/city-lafayette.png',
            alt: 'Illustration of downtown Lafayette with musicians, festival stage, and community gathering',
            caption: 'Handmade illustration of Lafayette celebrating Festival International de Louisiane, live zydeco musicians, and Cajun community culture.'
        },
        boise: {
            badge: 'March Box · Boise, ID',
            title: 'Boise, Idaho',
            items: 'Basque chorizo seasoning, wild huckleberry jam, and Idaho potato chips.',
            src: 'images/city-art/city-boise.png',
            alt: 'Illustration of Boise foothills, pine-lined river, and Basque dancers',
            caption: 'Handmade illustration of Boise showing the snow-capped foothills, Boise River, and traditional Basque dancers.'
        }
    };

    const tabButtons = cityTabs.querySelectorAll('.city-tab');
    const badgeEl = document.querySelector('#box-badge');
    const titleEl = document.querySelector('#box-title');
    const itemsEl = document.querySelector('#box-items');
    const imageEl = document.querySelector('#box-image');

    tabButtons.forEach(function (tab, idx) {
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
            if (imageEl) {
                imageEl.setAttribute('src', data.src);
                imageEl.setAttribute('alt', data.alt);
                imageEl.dataset.lightboxTitle = data.title + ' — City Illustration';
                imageEl.dataset.lightboxCaption = data.caption;
                imageEl.classList.remove('hero-art-swap');
                void imageEl.offsetWidth;
                imageEl.classList.add('hero-art-swap');
            }
        });
        tab.addEventListener('keydown', function (event) {
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                event.preventDefault();
                const dir = event.key === 'ArrowRight' ? 1 : -1;
                const nextTab = tabButtons[(idx + dir + tabButtons.length) % tabButtons.length];
                nextTab.focus();
                nextTab.click();
            }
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

// Subscribe page: restore saved City Box Vibe and gift note from URL or localStorage
const subscribeMonthSelect = document.querySelector('#subscribe-form #month');

if (subscribeMonthSelect) {
    const params = new URLSearchParams(window.location.search);
    const cityMap = {
        albuquerque: '2027-01',
        lafayette: '2027-02',
        boise: '2027-03',
        modesto: '2027-04'
    };
    const urlMonth = params.get('month') || cityMap[(params.get('city') || '').toLowerCase()];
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

    const giftNoteEl = document.querySelector('#subscribe-form #gift-note');
    const urlGiftTo = params.get('gift_to');
    const urlGiftNote = params.get('gift_note');
    if (giftNoteEl && (urlGiftTo || urlGiftNote) && giftNoteEl.value.trim() === '') {
        const prefix = urlGiftTo ? 'For ' + urlGiftTo + ': ' : '';
        giftNoteEl.value = (prefix + (urlGiftNote || '')).slice(0, 200);
    }
}

// Shared helper: native <dialog> modals
document.querySelectorAll('[data-open-dialog]').forEach(function (trigger) {
    trigger.hidden = false;
    trigger.addEventListener('click', function () {
        const dlg = document.getElementById(trigger.dataset.openDialog);
        if (dlg && typeof dlg.showModal === 'function') {
            const dlgForm = dlg.querySelector('form');
            const dlgStatus = dlg.querySelector('[id$="-dialog-status"]');
            if (dlgForm) {
                dlgForm.reset();
                dlgForm.hidden = false;
            }
            if (dlgStatus) {
                dlgStatus.hidden = true;
            }
            dlg.showModal();
        }
    });
});

document.querySelectorAll('.marlowby-dialog').forEach(function (dlg) {
    const closeBtn = dlg.querySelector('.dialog-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            dlg.close();
        });
    }
    dlg.addEventListener('click', function (event) {
        if (event.target === dlg) {
            dlg.close();
        }
    });
});

// About page: favorite local food toggles and contact modal
document.querySelectorAll('.team-food-btn').forEach(function (btn) {
    btn.hidden = false;
    btn.addEventListener('click', function () {
        const note = btn.nextElementSibling;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        if (note) { note.hidden = expanded; }
    });
});

const contactModalForm = document.querySelector('#contact-modal-form');
if (contactModalForm) {
    contactModalForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const status = document.querySelector('#contact-dialog-status');
        const name = document.querySelector('#contact-name').value.trim();
        contactModalForm.hidden = true;
        status.textContent = 'Thanks, ' + (name || 'friend') + '! This is a student demo—no message was sent, but our real email is hello@marlowbybox.com.';
        status.hidden = false;
    });
}

// Subscribe page: gift character counter, live card preview, and preference chips
const giftCharCount = document.querySelector('#gift-char-count');
const giftCardPreview = document.querySelector('#gift-card-preview');
const subGiftNote = document.querySelector('#subscribe-form #gift-note');

if (subGiftNote && giftCharCount && giftCardPreview) {
    function syncGiftPreview() {
        const val = subGiftNote.value;
        giftCharCount.textContent = val.length + ' / 200';
        giftCardPreview.textContent = val.trim() || 'Your message will appear here.';
    }
    subGiftNote.addEventListener('input', syncGiftPreview);
    syncGiftPreview();
}

const prefChipsWrap = document.querySelector('.pref-chips');
const subNoteArea = document.querySelector('#subscribe-form #note');

if (prefChipsWrap && subNoteArea) {
    prefChipsWrap.hidden = false;
    prefChipsWrap.querySelectorAll('.pref-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
            const pref = chip.dataset.pref;
            const isActive = chip.getAttribute('aria-pressed') === 'true';
            chip.setAttribute('aria-pressed', String(!isActive));
            const parts = subNoteArea.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
            if (!isActive) {
                if (parts.indexOf(pref) === -1) { parts.push(pref); }
            } else {
                const idx = parts.indexOf(pref);
                if (idx !== -1) { parts.splice(idx, 1); }
            }
            subNoteArea.value = parts.join(', ');
        });
    });
}

// Home page: interactive Albuquerque box inspector
const abqDetail = document.querySelector('#abq-inspector-detail');

if (abqDetail) {
    abqDetail.hidden = false;
    const abqItems = {
        salsa: {
            text: 'Small-batch roasted green chile salsa by Marisol at Mesa Verde Chile Co.',
            label: 'Meet Mesa Verde Chile Co. →',
            href: 'makers.html#mesa-verde'
        },
        pancake: {
            text: 'Stone-ground blue corn pancake mix packed by Mesa Verde Chile Co.',
            label: 'Meet Mesa Verde Chile Co. →',
            href: 'makers.html#mesa-verde'
        },
        clay: {
            text: 'Wheel-thrown ceramic salsa dish shaped by Teo at Cottonwood Clay Studio.',
            label: 'Meet Cottonwood Clay Studio →',
            href: 'makers.html#cottonwood-clay'
        },
        guide: {
            text: 'Illustrated Albuquerque food guide & maker story cards tucked inside every box.',
            label: 'Explore Albuquerque →',
            href: 'cities.html'
        }
    };

    const inspectorBtns = document.querySelectorAll('.inspector-btn');
    const detailText = document.querySelector('#abq-inspector-text');
    const detailLink = document.querySelector('#abq-inspector-link');

    inspectorBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            inspectorBtns.forEach(function (other) {
                other.setAttribute('aria-pressed', String(other === btn));
            });
            const info = abqItems[btn.dataset.item];
            if (!info) { return; }
            detailText.textContent = info.text;
            detailLink.textContent = info.label;
            detailLink.setAttribute('href', info.href);
        });
    });
}

// Home page: interactive Give a City postcard preview
const homeGiftTo = document.querySelector('#home-gift-to');
const homeGiftNote = document.querySelector('#home-gift-note');
const homeGiftCta = document.querySelector('#home-gift-cta');

if (homeGiftTo && homeGiftNote && homeGiftCta) {
    const giftFormWrap = document.querySelector('.gift-preview-form');
    if (giftFormWrap) { giftFormWrap.hidden = false; }
    const previewTo = document.querySelector('#home-gift-preview-to');
    const previewNote = document.querySelector('#home-gift-preview-note');

    function syncHomeGift() {
        const toVal = homeGiftTo.value.trim();
        const noteVal = homeGiftNote.value.trim();
        previewTo.textContent = 'To: ' + (toVal || 'Someone you love');
        previewNote.textContent = noteVal ? '"' + noteVal + '"' : '"A new U.S. city in your mailbox—enjoy every bite!"';
        const q = new URLSearchParams({ gift: 'yes' });
        if (toVal) { q.set('gift_to', toVal); }
        if (noteVal) { q.set('gift_note', noteVal); }
        homeGiftCta.setAttribute('href', 'subscribe.html?' + q.toString());
    }

    homeGiftTo.addEventListener('input', syncHomeGift);
    homeGiftNote.addEventListener('input', syncHomeGift);
}

// How It Works page: interactive "Open the Box" stage, shipping estimator, and FAQ filter
const boxStage = document.querySelector('#box-stage');

if (boxStage) {
    boxStage.hidden = false;
    const stageData = {
        snacks: {
            title: 'Snacks',
            desc: 'A small batch of treats to share or keep to yourself.',
            example: 'January example: Blue corn & green chile tortilla snacks from Albuquerque.'
        },
        pantry: {
            title: 'Pantry goods',
            desc: 'Sauces, mixes, and spices that you can use to cook with.',
            example: 'January example: Green chile salsa & blue corn pancake mix from Mesa Verde Chile Co.'
        },
        handmade: {
            title: 'A handmade item',
            desc: 'A clay dish, a print, or another piece made by a local maker.',
            example: 'January example: Wheel-thrown clay dish by Teo at Cottonwood Clay Studio.'
        },
        guide: {
            title: 'A city guide card',
            desc: 'Foods to try, places to know, and a fun fact about the city.',
            example: 'January example: "Red or green?" ordering guide and local Albuquerque spots.'
        },
        story: {
            title: 'A maker story card',
            desc: 'Meet the person behind your favorite item.',
            example: 'January example: Marisol and Teo\'s workshop stories and recipes.'
        }
    };

    const stageTabs = boxStage.querySelectorAll('.box-stage-tab');
    const stageTitle = document.querySelector('#stage-title');
    const stageDesc = document.querySelector('#stage-desc');
    const stageExample = document.querySelector('#stage-example');

    stageTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            stageTabs.forEach(function (other) {
                other.setAttribute('aria-selected', String(other === tab));
            });
            const d = stageData[tab.dataset.part];
            if (!d) { return; }
            stageTitle.textContent = d.title;
            stageDesc.textContent = d.desc;
            stageExample.textContent = d.example;
        });
    });
}

const shippingEst = document.querySelector('#shipping-estimator');
if (shippingEst) {
    shippingEst.hidden = false;
    const estState = document.querySelector('#est-state');
    const estMonth = document.querySelector('#est-month');
    const estOutput = document.querySelector('#est-output');

    function updateEstimate() {
        const days = Number(estState.value);
        const minDay = 1 + days;
        const maxDay = minDay + 2;
        const monthName = estMonth.value.split(' ')[0];
        estOutput.textContent = estMonth.value + ' ships ' + monthName + ' 1st — estimated arrival: ' + monthName + ' ' + minDay + '–' + maxDay + '.';
    }
    estState.addEventListener('change', updateEstimate);
    estMonth.addEventListener('change', updateEstimate);
    updateEstimate();
}

const faqFilters = document.querySelector('.faq-filters');
if (faqFilters) {
    faqFilters.hidden = false;
    const faqItems = document.querySelectorAll('.faq details[data-faq-cat]');
    const faqBtns = faqFilters.querySelectorAll('.filter-btn');

    faqBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const cat = btn.dataset.faq;
            faqBtns.forEach(function (other) {
                other.setAttribute('aria-pressed', String(other === btn));
            });
            faqItems.forEach(function (item) {
                item.hidden = !(cat === 'all' || item.dataset.faqCat === cat);
            });
        });
    });
}

// Plans page: interactive postcard recipient name
const plansGiftTo = document.querySelector('#plans-gift-to');
const plansPostcardTo = document.querySelector('#plans-postcard-to');
const plansPostcardForm = document.querySelector('#plans-postcard-form');

if (plansGiftTo && plansPostcardTo && plansPostcardForm) {
    plansPostcardForm.hidden = false;
    plansGiftTo.addEventListener('input', function () {
        plansPostcardTo.textContent = plansGiftTo.value.trim() || 'Someone you love';
    });
}

// Cities page: interactive U.S. route map pins + floating City Preview Card
const usRouteMap = document.querySelector('#us-route-map');
if (usRouteMap) {
    usRouteMap.hidden = false;
    const mapPins = usRouteMap.querySelectorAll('.map-pin');
    const previewMonth = document.querySelector('#map-preview-month');
    const previewCity = document.querySelector('#map-preview-city');
    const previewDesc = document.querySelector('#map-preview-desc');
    const jumpBtn = document.querySelector('#map-jump-btn');
    const subLink = document.querySelector('#map-sub-link');
    let selectedCity = 'Albuquerque, New Mexico';

    const usStates = usRouteMap.querySelectorAll('.us-state');

    function selectPin(pin) {
        mapPins.forEach(function (other) {
            other.classList.toggle('is-active', other === pin);
        });
        if (pin.parentNode) { pin.parentNode.appendChild(pin); }
        const targetState = pin.dataset.state;
        usStates.forEach(function (stateEl) {
            const isMatch = stateEl.dataset.state === targetState;
            stateEl.classList.toggle('is-active', isMatch);
            if (isMatch && stateEl.parentNode) { stateEl.parentNode.appendChild(stateEl); }
        });
        selectedCity = pin.dataset.cityTarget;
        if (previewMonth) { previewMonth.textContent = pin.dataset.month; }
        if (previewCity) { previewCity.textContent = selectedCity; }
        if (previewDesc) { previewDesc.textContent = pin.dataset.preview; }
        if (subLink) {
            const slug = pin.dataset.slug;
            subLink.hidden = !slug;
            if (slug) { subLink.setAttribute('href', 'subscribe.html?city=' + slug); }
        }
        const previewCard = document.querySelector('#map-preview-card');
        if (previewCard && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            previewCard.classList.remove('is-updating');
            void previewCard.offsetWidth;
            previewCard.classList.add('is-updating');
        }
    }

    usStates.forEach(function (stateEl) {
        function activateState() {
            const matchingPin = usRouteMap.querySelector('.map-pin[data-state="' + stateEl.dataset.state + '"]');
            if (matchingPin) { selectPin(matchingPin); }
        }
        stateEl.addEventListener('click', activateState);
        stateEl.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateState();
            }
        });
    });

    mapPins.forEach(function (pin) {
        pin.addEventListener('click', function () { selectPin(pin); });
        pin.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                selectPin(pin);
            }
        });
    });

    const backToMapBtn = document.querySelector('#back-to-map-btn');

    if (jumpBtn) {
        jumpBtn.addEventListener('click', function () {
            const searchBox = document.querySelector('#city-search');
            const allBtn = document.querySelector('.filter-btn[data-region="all"]');
            if (allBtn) { allBtn.click(); }
            if (searchBox) {
                searchBox.value = selectedCity.split(',')[0];
                searchBox.dispatchEvent(new Event('input', { bubbles: true }));
                searchBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            if (backToMapBtn) { backToMapBtn.hidden = false; }
        });
    }

    if (backToMapBtn) {
        backToMapBtn.addEventListener('click', function () {
            const searchBox = document.querySelector('#city-search');
            if (searchBox) {
                searchBox.value = '';
                searchBox.dispatchEvent(new Event('input', { bubbles: true }));
            }
            usRouteMap.scrollIntoView({ behavior: 'smooth', block: 'start' });
            backToMapBtn.hidden = true;
        });
    }
}

const suggestForm = document.querySelector('#suggest-city-form');
const wishlistStatus = document.querySelector('#wishlist-status');
const wishlistCount = document.querySelector('#wishlist-count');
if (wishlistStatus) { wishlistStatus.hidden = false; }
if (suggestForm) {
    suggestForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const city = document.querySelector('#suggest-city-name').value.trim();
        const status = document.querySelector('#suggest-dialog-status');
        suggestForm.hidden = true;
        if (wishlistCount) { wishlistCount.textContent = String(Number(wishlistCount.textContent) + 1); }
        status.textContent = 'Added ' + (city || 'your city') + ' to the Subscriber Wishlist!';
        status.hidden = false;
    });
}

// Makers page: filter pills + Become a Maker modal
const makerFilters = document.querySelector('.maker-filters');
if (makerFilters) {
    makerFilters.hidden = false;
    const makerCards = document.querySelectorAll('.maker-card');
    const makerBtns = makerFilters.querySelectorAll('.filter-btn');

    makerBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const val = btn.dataset.makerFilter;
            makerBtns.forEach(function (other) {
                other.setAttribute('aria-pressed', String(other === btn));
            });
            makerCards.forEach(function (card) {
                card.hidden = !(val === 'all' || card.dataset.city === val || card.dataset.cat === val);
            });
        });
    });
}

const makerApplyForm = document.querySelector('#maker-apply-form');
if (makerApplyForm) {
    makerApplyForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const biz = document.querySelector('#maker-biz').value.trim();
        const status = document.querySelector('#maker-dialog-status');
        makerApplyForm.hidden = true;
        status.textContent = 'Thanks for applying, ' + (biz || 'maker') + '! (Demo submission—no data sent.)';
        status.hidden = false;
    });
}

// Credits page: category filter pills + one-click Copy buttons
const creditsFilters = document.querySelector('.credits-filters');
if (creditsFilters) {
    creditsFilters.hidden = false;
    const creditSections = document.querySelectorAll('.credits-section[data-credit-cat]');
    const creditBtns = creditsFilters.querySelectorAll('.filter-btn');

    creditBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const cat = btn.dataset.creditFilter;
            creditBtns.forEach(function (other) {
                other.setAttribute('aria-pressed', String(other === btn));
            });
            creditSections.forEach(function (sec) {
                sec.hidden = !(cat === 'all' || sec.dataset.creditCat === cat);
            });
        });
    });

    document.querySelectorAll('.credits-list li').forEach(function (li) {
        const text = li.textContent.trim();
        const span = document.createElement('span');
        span.className = 'credit-text';
        while (li.firstChild) { span.appendChild(li.firstChild); }
        li.appendChild(span);

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'copy-cite-btn';
        copyBtn.textContent = 'Copy';
        copyBtn.addEventListener('click', function () {
            function markCopied() {
                copyBtn.textContent = 'Copied!';
                setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1500);
            }
            function fallbackCopy() {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    markCopied();
                } finally {
                    document.body.removeChild(ta);
                }
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(markCopied, fallbackCopy);
            } else {
                fallbackCopy();
            }
        });
        li.appendChild(copyBtn);
    });
}

// Cities page: 3-slide image carousel (hover arrows + swipe + oval dot indicator)
const cityCarousels = document.querySelectorAll('[data-city-carousel]');
if (cityCarousels.length) {
    cityCarousels.forEach(function (carousel) {
        const track = carousel.querySelector('.city-carousel-track');
        const slides = carousel.querySelectorAll('.city-carousel-slide');
        const prevBtn = carousel.querySelector('.carousel-arrow--prev');
        const nextBtn = carousel.querySelector('.carousel-arrow--next');
        const dotsWrap = carousel.querySelector('.carousel-dots');
        const dots = carousel.querySelectorAll('.carousel-dot');
        if (!track || !slides.length) { return; }

        if (prevBtn) { prevBtn.hidden = false; }
        if (nextBtn) { nextBtn.hidden = false; }
        if (dotsWrap) { dotsWrap.hidden = false; }

        let currentIndex = 0;

        function updateDots(index) {
            dots.forEach(function (dot, i) {
                const active = i === index;
                dot.classList.toggle('is-active', active);
                dot.setAttribute('aria-selected', String(active));
            });
            slides.forEach(function (slide, i) {
                slide.classList.remove('is-entering');
                if (i === index) {
                    void slide.offsetWidth;
                    slide.classList.add('is-entering');
                }
            });
        }

        function goToSlide(index) {
            currentIndex = (index + slides.length) % slides.length;
            track.scrollTo({ left: currentIndex * track.clientWidth, behavior: 'smooth' });
            updateDots(currentIndex);
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', function () { goToSlide(currentIndex - 1); });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', function () { goToSlide(currentIndex + 1); });
        }
        dots.forEach(function (dot, i) {
            dot.addEventListener('click', function () { goToSlide(i); });
        });

        let scrollTimer;
        track.addEventListener('scroll', function () {
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(function () {
                if (track.clientWidth > 0) {
                    const idx = Math.round(track.scrollLeft / track.clientWidth);
                    if (idx !== currentIndex && idx >= 0 && idx < slides.length) {
                        currentIndex = idx;
                        updateDots(currentIndex);
                    }
                }
            }, 60);
        }, { passive: true });
    });
}

// Click-to-expand image lightbox with description
const lightboxImages = document.querySelectorAll('img[data-lightbox-caption]');
if (lightboxImages.length) {
    const dialog = document.createElement('dialog');
    dialog.className = 'image-lightbox';
    dialog.id = 'image-lightbox';
    dialog.setAttribute('aria-labelledby', 'lightbox-title');
    dialog.innerHTML =
        '<button type="button" class="lightbox-close" aria-label="Close expanded image">&times;</button>' +
        '<div class="lightbox-media"><img class="lightbox-img" src="" alt=""></div>' +
        '<div class="lightbox-body">' +
        '<h3 class="lightbox-title" id="lightbox-title"></h3>' +
        '<p class="lightbox-caption" id="lightbox-desc"></p>' +
        '</div>';
    document.body.appendChild(dialog);

    const closeBtn = dialog.querySelector('.lightbox-close');
    const lbImg = dialog.querySelector('.lightbox-img');
    const lbTitle = dialog.querySelector('#lightbox-title');
    const lbDesc = dialog.querySelector('#lightbox-desc');

    let savedScrollY = 0;

    function openLightbox(img) {
        savedScrollY = window.scrollY;
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.getAttribute('alt') || '';
        lbTitle.textContent = img.dataset.lightboxTitle || lbImg.alt;
        lbDesc.textContent = img.dataset.lightboxCaption || '';
        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
            closeBtn.focus({ preventScroll: true });
            window.scrollTo({ top: savedScrollY, behavior: 'instant' });
        }
    }

    lightboxImages.forEach(function (img) {
        img.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            openLightbox(img);
        });
        img.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                event.stopPropagation();
                openLightbox(img);
            }
        });
    });

    closeBtn.addEventListener('click', function () {
        dialog.close();
    });
    dialog.addEventListener('close', function () {
        window.scrollTo({ top: savedScrollY, behavior: 'instant' });
    });
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}

// How It Works: FAQ question contact form
const faqContactForm = document.querySelector('#faq-contact-form');
if (faqContactForm) {
    const faqName = document.querySelector('#faq-name');
    const faqEmail = document.querySelector('#faq-email');
    const faqTopic = document.querySelector('#faq-topic');
    const faqMessage = document.querySelector('#faq-message');
    const faqNameErr = document.querySelector('#faq-name-error');
    const faqEmailErr = document.querySelector('#faq-email-error');
    const faqMessageErr = document.querySelector('#faq-message-error');
    const faqThanks = document.querySelector('#faq-contact-thanks');
    const faqThanksMsg = document.querySelector('#faq-thanks-msg');
    const faqAskAnother = document.querySelector('#faq-ask-another');

    faqContactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        faqNameErr.textContent = '';
        faqEmailErr.textContent = '';
        faqMessageErr.textContent = '';

        let firstBad = null;
        const nameVal = faqName.value.trim();
        const emailVal = faqEmail.value.trim();
        const msgVal = faqMessage.value.trim();

        if (!nameVal) {
            faqNameErr.textContent = 'Please enter your name.';
            firstBad = firstBad || faqName;
        }
        if (!emailVal || !emailVal.includes('@') || !emailVal.includes('.')) {
            faqEmailErr.textContent = 'Please enter a valid email address.';
            firstBad = firstBad || faqEmail;
        }
        if (msgVal.length < 5) {
            faqMessageErr.textContent = 'Please write a short question (at least 5 characters).';
            firstBad = firstBad || faqMessage;
        }

        if (firstBad) {
            firstBad.focus();
            return;
        }

        faqThanksMsg.textContent =
            'Thanks, ' + nameVal + '! Your ' + faqTopic.value.toLowerCase() +
            ' question has been noted for ' + emailVal +
            ' (demo form for our BPA student project — no message was sent).';
        faqContactForm.hidden = true;
        faqThanks.hidden = false;
    });

    if (faqAskAnother) {
        faqAskAnother.addEventListener('click', function () {
            faqContactForm.reset();
            faqNameErr.textContent = '';
            faqEmailErr.textContent = '';
            faqMessageErr.textContent = '';
            faqThanks.hidden = true;
            faqContactForm.hidden = false;
            faqName.focus();
        });
    }
}

// Cities page: Coming Soon 3D curved circular gallery
const comingSoonRing = document.querySelector('#coming-soon-ring');
if (comingSoonRing) {
    const ringControls = document.querySelector('#coming-soon-controls');
    const ringStatus = document.querySelector('#ring-status');
    const ringPrev = document.querySelector('#ring-prev');
    const ringNext = document.querySelector('#ring-next');
    const ringResume = document.querySelector('#ring-resume');
    const allTiles = Array.from(comingSoonRing.querySelectorAll('.city-tile'));
    const reduceMotionRing = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let activeIndex = 0;
    let isPaused = false;
    let ringTimer = null;

    comingSoonRing.classList.add('is-ring-active');
    if (ringControls) { ringControls.hidden = false; }

    function getVisibleTiles() {
        return allTiles.filter(function (tile) { return !tile.hidden; });
    }

    function layoutRing() {
        const tiles = getVisibleTiles();
        if (!tiles.length) {
            if (ringControls) { ringControls.hidden = true; }
            return;
        }
        if (ringControls) { ringControls.hidden = false; }
        if (activeIndex >= tiles.length) { activeIndex = 0; }

        const n = tiles.length;
        const isMobile = window.innerWidth <= 700;
        const spacing = isMobile ? 175 : 220;

        tiles.forEach(function (tile, idx) {
            let offset = idx - activeIndex;
            if (offset > n / 2) { offset -= n; }
            if (offset < -n / 2) { offset += n; }

            const absOff = Math.abs(offset);
            const x = offset * spacing;
            const z = -absOff * 78;
            const rotY = -offset * 22;
            const scale = offset === 0 ? 1 : Math.max(0.84, 1 - absOff * 0.06);

            tile.style.transform =
                'translate(-50%, -50%) translate3d(' + x + 'px, 0, ' + z + 'px) rotateY(' + rotY + 'deg) scale(' + scale + ')';
            tile.style.zIndex = String(20 - Math.round(absOff));
            tile.classList.toggle('is-focused', isPaused && offset === 0);

            if (!isPaused) {
                tile.style.opacity = absOff > 2 ? '0.15' : '1';
            } else {
                tile.style.opacity = offset === 0 ? '1' : (absOff > 2 ? '0.15' : '0.52');
            }
        });
    }

    function stopAutoRotate() {
        if (ringTimer) {
            clearInterval(ringTimer);
            ringTimer = null;
        }
    }

    function startAutoRotate() {
        stopAutoRotate();
        if (reduceMotionRing || isPaused) { return; }
        ringTimer = setInterval(function () {
            const tiles = getVisibleTiles();
            if (tiles.length > 1) {
                activeIndex = (activeIndex + 1) % tiles.length;
                layoutRing();
            }
        }, 3200);
    }

    function pauseOnTile(tile) {
        const tiles = getVisibleTiles();
        const idx = tiles.indexOf(tile);
        if (idx === -1) { return; }

        if (isPaused && idx === activeIndex) {
            resumeRing();
            return;
        }

        isPaused = true;
        activeIndex = idx;
        stopAutoRotate();
        comingSoonRing.classList.add('is-ring-paused');
        if (ringResume) { ringResume.hidden = false; }
        if (ringStatus) {
            ringStatus.textContent = 'Viewing ' + (tile.dataset.name || 'city') + '. Click again or Resume rotation to continue.';
        }
        layoutRing();
    }

    function resumeRing() {
        isPaused = false;
        comingSoonRing.classList.remove('is-ring-paused');
        if (ringResume) { ringResume.hidden = true; }
        if (ringStatus) {
            ringStatus.textContent = 'Click any city to pause and bring it to center.';
        }
        layoutRing();
        startAutoRotate();
    }

    allTiles.forEach(function (tile) {
        tile.setAttribute('tabindex', '0');
        tile.setAttribute('role', 'button');
        tile.addEventListener('click', function () { pauseOnTile(tile); });
        tile.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                pauseOnTile(tile);
            }
        });
    });

    if (ringPrev) {
        ringPrev.addEventListener('click', function () {
            const tiles = getVisibleTiles();
            if (!tiles.length) { return; }
            activeIndex = (activeIndex - 1 + tiles.length) % tiles.length;
            layoutRing();
        });
    }
    if (ringNext) {
        ringNext.addEventListener('click', function () {
            const tiles = getVisibleTiles();
            if (!tiles.length) { return; }
            activeIndex = (activeIndex + 1) % tiles.length;
            layoutRing();
        });
    }
    if (ringResume) {
        ringResume.addEventListener('click', resumeRing);
    }

    const citySearchInput = document.querySelector('#city-search');
    if (citySearchInput) {
        citySearchInput.addEventListener('input', function () { setTimeout(layoutRing, 0); });
    }
    document.querySelectorAll('.filter-btn[data-region]').forEach(function (btn) {
        btn.addEventListener('click', function () { setTimeout(layoutRing, 0); });
    });

    let touchStartX = 0;
    comingSoonRing.addEventListener('touchstart', function (event) {
        if (event.touches.length === 1) {
            touchStartX = event.touches[0].clientX;
        }
    }, { passive: true });

    comingSoonRing.addEventListener('touchend', function (event) {
        if (!event.changedTouches.length) { return; }
        const dx = event.changedTouches[0].clientX - touchStartX;
        const tiles = getVisibleTiles();
        if (!tiles.length || Math.abs(dx) < 40) { return; }
        activeIndex = dx > 0
            ? (activeIndex - 1 + tiles.length) % tiles.length
            : (activeIndex + 1) % tiles.length;
        layoutRing();
    }, { passive: true });

    window.addEventListener('resize', layoutRing);
    layoutRing();
    startAutoRotate();
}