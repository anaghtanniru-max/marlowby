// Marlowby animations: scroll reveals, price-toggle swap and order-summary highlights.
// Everything here is decoration. Without JavaScript the page still shows normally,
// and people who ask their device for reduced motion get no movement at all.
// The matching CSS is in section 11 of css/styles.css.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Restarts a CSS animation on an element, even if it already ran once
function replayAnimation(element, className) {
    element.classList.remove(className);
    void element.offsetWidth; // forces the browser to notice the class was removed
    element.classList.add(className);
}

// ----- 1. Scroll reveal -----
// Elements fade and rise into place the first time they scroll into view.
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
    '.faq details'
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

// ----- 2. Plans page: prices slide in when the toggle changes them -----
const toggleButtonsForAnimation = document.querySelectorAll('.toggle-btn');

toggleButtonsForAnimation.forEach(function (button) {
    button.addEventListener('click', function () {
        if (reduceMotion) { return; }
        document.querySelectorAll('.plan-grid .plan-price').forEach(function (price) {
            replayAnimation(price, 'price-swap');
        });
    });
});

// ----- 3. Subscribe page: a summary value flashes when it changes -----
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
