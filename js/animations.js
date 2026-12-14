// Marlowby animations: scroll reveals, price-toggle swap and order-summary highlights.
// Everything here is decoration. Without JavaScript the page still shows normally,
// and people who ask their device for reduced motion get no movement at all.
// The matching CSS is in css/animations.css.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Restarts a CSS animation on an element, even if it already ran once
function replayAnimation(element, className) {
    element.classList.remove(className);
    void element.offsetWidth; // forces the browser to notice the class was removed
    element.classList.add(className);
}

// ----- 1. Scroll reveal -----
// Elements fade and drop into place the first time they scroll into view.
// Items in the same group (like the three plan cards) arrive one after another.
const revealSelectors = [
    '.plan-grid > .plan-card',
    '.plan-cards > .plan-card',
    '.price-toggle',
    '.compare',
    '.policy-note',
    '.gift-box',
    '#subscribe-form > .field',
    '#subscribe-form > fieldset',
    '.order-summary',
    '.faq h2',
    '.faq details',
    '.steps-section h2',
    '.box-contents h2',
    '.box-list > .box-item',
    '.box-includes h2',
    '.includes-grid > .includes-item',
    '.shipping-info',
    '.page-cta',
    '.city-controls',
    '.city-grid > .city-card',
    '.fiction-note',
    '.coming-soon h2',
    '.tile-grid > .city-tile',
    '.maker-grid > .maker-card',
    '.impact h2',
    '.impact-grid > .impact-stat',
    '.trust-list > li',
    '.home-about-inner',
    '.home-section h2',
    '.home-section-link',
    '.home-featured-grid',
    '.explore-grid > .explore-card',
    '.reviews-grid > .review-card',
    '.gift-band-inner',
    '.home-cta .container',
    '.story-text',
    '.story-media',
    '.about-values h2',
    '.values-grid > .value-card',
    '.about-team h2',
    '.team-grid > .team-card',
    '.about-contact',
    '.about-cta .container'
];

if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    const groupCounts = new Map();

    document.querySelectorAll(revealSelectors.join(', ')).forEach(function (element) {
        // Skip things that start hidden (like the gift note); they have their own animation
        if (element.hidden) { return; }

        // Stagger: each item waits a little longer than the one before it in its group
        const group = element.parentElement;
        const position = groupCounts.get(group) || 0;
        groupCounts.set(group, position + 1);
        element.style.setProperty('--reveal-delay', Math.min(position * 0.08, 0.4) + 's');

        element.classList.add('reveal');

        // Once it has arrived, remove the reveal classes so the element's
        // own hover transitions work again without the stagger delay
        element.addEventListener('transitionend', function finishReveal(event) {
            if (event.target === element && event.propertyName === 'transform') {
                element.classList.remove('reveal', 'is-visible');
                element.style.removeProperty('--reveal-delay');
                element.removeEventListener('transitionend', finishReveal);
            }
        });

        revealObserver.observe(element);
    });
}

// ----- 2. How It Works: the five steps arrive in reading order -----
// Desktop, all five cards in one row: they slide in from the left, one after another.
// Cards wrapped onto more than one row, or any phone: each card drops down from
// above as it scrolls into view, so they arrive top to bottom.
const stepList = document.querySelector('.steps');

if (stepList && !reduceMotion && 'IntersectionObserver' in window) {
    const steps = Array.from(stepList.querySelectorAll('.step'));
    const phoneQuery = window.matchMedia('(max-width: 700px)');
    let stepsRevealed = 0;

    // Picks "across" or "down" from how the cards are laid out right now
    function chooseStepDirection() {
        const oneRow = steps.every(function (step) {
            return step.offsetTop === steps[0].offsetTop;
        });
        const direction = (oneRow && !phoneQuery.matches) ? 'across' : 'down';
        stepList.classList.toggle('steps-across', direction === 'across');
        stepList.classList.toggle('steps-down', direction === 'down');
        return direction;
    }

    function showStep(step, delay) {
        step.style.setProperty('--step-delay', delay + 's');
        step.classList.add('is-visible');
        stepsRevealed++;
        stepObserver.unobserve(step);

        // Once it has arrived, clean up so nothing is left half-styled
        step.addEventListener('transitionend', function finishStep(event) {
            if (event.target === step && event.propertyName === 'transform') {
                step.classList.remove('step-reveal', 'is-visible');
                step.style.removeProperty('--step-delay');
                step.removeEventListener('transitionend', finishStep);
            }
        });
    }

    const stepObserver = new IntersectionObserver(function (entries) {
        const direction = chooseStepDirection();

        if (direction === 'across') {
            if (!entries.some(function (entry) { return entry.isIntersecting; })) { return; }
            // One row: as soon as the row is in view, all cards go left to right
            steps.forEach(function (step, index) {
                if (step.classList.contains('step-reveal') && !step.classList.contains('is-visible')) {
                    showStep(step, index * 0.12);
                }
            });
        } else {
            // Wrapped or phone: only the cards that just came into view, top first
            entries
                .filter(function (entry) { return entry.isIntersecting; })
                .forEach(function (entry, order) {
                    showStep(entry.target, order * 0.12);
                });
        }

        if (stepsRevealed === steps.length) {
            stepObserver.disconnect();
            window.removeEventListener('resize', chooseStepDirection);
        }
    }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

    chooseStepDirection();
    // If the window is resized before the steps are reached, update the direction
    window.addEventListener('resize', chooseStepDirection);

    steps.forEach(function (step) {
        step.classList.add('step-reveal');
        stepObserver.observe(step);
    });
}

// ----- 3. Plans page: prices slide in when the toggle changes them -----
const toggleButtonsForAnimation = document.querySelectorAll('.toggle-btn');
let currentView = 'per-box';

toggleButtonsForAnimation.forEach(function (button) {
    button.addEventListener('click', function () {
        if (button.dataset.view === currentView) { return; }
        currentView = button.dataset.view;
        if (reduceMotion) { return; }
        document.querySelectorAll('.plan-grid .plan-price').forEach(function (price) {
            replayAnimation(price, 'price-swap');
        });
    });
});

// ----- 4. Subscribe page: a summary value flashes when it changes -----
const summaryValues = document.querySelectorAll('.summary-list span');

if (summaryValues.length && !reduceMotion) {
    const summaryObserver = new MutationObserver(function (changes) {
        changes.forEach(function (change) {
            const oldText = change.removedNodes.length ? change.removedNodes[0].textContent : '';
            // Only flash when the value is actually different
            if (oldText !== change.target.textContent) {
                replayAnimation(change.target, 'value-flash');
            }
        });
    });

    summaryValues.forEach(function (value) {
        summaryObserver.observe(value, { childList: true });
    });
}
