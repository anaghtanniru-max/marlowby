// Marlowby animations: scroll reveals, price-toggle swap and order-summary highlights.
// Everything here is decoration. Without JavaScript the page still shows normally,
// and people who ask their device for reduced motion get no movement at all.
// The matching CSS is in css/animations.css.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ----- 0. Branded Postmark Loading Screen (once per session, skipped for reduced motion) -----
const marlowbyLoader = document.querySelector('#marlowby-loader');
if (marlowbyLoader && !reduceMotion) {
    let alreadyLoaded = false;
    try {
        alreadyLoaded = sessionStorage.getItem('marlowbyLoaded') === 'true';
    } catch (e) {
        alreadyLoaded = false;
    }

    if (!alreadyLoaded) {
        marlowbyLoader.hidden = false;
        try { sessionStorage.setItem('marlowbyLoaded', 'true'); } catch (e) { /* ignore */ }
        const minWait = new Promise(function (resolve) { setTimeout(resolve, 750); });
        const fontsReady = (document.fonts && document.fonts.ready)
            ? Promise.race([
                Promise.all([
                    document.fonts.ready,
                    document.fonts.load('700 1em "Fraunces"'),
                    document.fonts.load('400 1em "Sedgwick Ave Display"')
                ]),
                new Promise(function (resolve) { setTimeout(resolve, 2000); })
            ])
            : Promise.resolve();

        Promise.all([minWait, fontsReady]).then(function () {
            marlowbyLoader.classList.add('is-done');
            setTimeout(function () {
                marlowbyLoader.hidden = true;
            }, 550);
        });
    }
}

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
    '.faq details',
    '.box-list > .box-item',
    '.includes-grid > .includes-item',
    '.shipping-info',
    '.page-cta',
    '.city-controls',
    '.city-grid > .city-card',
    '.tile-grid > .city-tile',
    '.maker-grid > .maker-card',
    '.impact-grid > .impact-stat',
    '.trust-list > li',
    '.home-peek-stage',
    '.home-about-inner',
    '.home-featured-grid',
    '.explore-grid > .explore-card',
    '.reviews-grid > .review-card',
    '.gift-band-inner',
    '.home-cta .container',
    '.story-text',
    '.story-media',
    '.values-grid > .value-card',
    '.team-grid > .team-card',
    '.about-contact',
    '.about-cta .container',
    '.us-map-card',
    '.map-preview-card',
    '.cost-breakdown',
    '.credits-section',
    '.box-stage',
    '.shipping-estimator',
    '.faq-contact',
    '.home-impact-strip'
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

// ----- 5. Subscribe page: hand-coded canvas confetti burst -----
// Replaces external confetti libraries so the site stays 100% vanilla JS and works offline.
function confetti(options) {
    const opts = options || {};
    if (opts.disableForReducedMotion && reduceMotion) { return; }

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const count = opts.particleCount || 100;
    const spreadRad = ((opts.spread || 70) * Math.PI) / 180;
    const originX = ((opts.origin && opts.origin.x !== undefined) ? opts.origin.x : 0.5) * canvas.width;
    const originY = ((opts.origin && opts.origin.y !== undefined) ? opts.origin.y : 0.6) * canvas.height;
    const colors = opts.colors || ['#16115E', '#FF653F', '#FFC85C', '#3730AA'];

    const particles = [];
    for (let i = 0; i < count; i++) {
        // Fan upward around -90 degrees (-Math.PI / 2)
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * spreadRad;
        const speed = 6 + Math.random() * 10;
        particles.push({
            x: originX,
            y: originY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            w: 6 + Math.random() * 6,
            h: 4 + Math.random() * 5,
            color: colors[i % colors.length],
            rotation: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.25,
            alpha: 1
        });
    }

    function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;

        particles.forEach(function (p) {
            p.vx *= 0.985;
            p.vy = p.vy * 0.985 + 0.32;
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.spin;
            p.alpha -= 0.011;

            if (p.alpha > 0 && p.y < canvas.height + 20) {
                alive = true;
                ctx.save();
                ctx.globalAlpha = Math.max(0, p.alpha);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            }
        });

        if (alive) {
            requestAnimationFrame(tick);
        } else {
            canvas.remove();
        }
    }

    requestAnimationFrame(tick);
}

// ----- 6. Local Makers: animated count-up for impact stats -----
const impactNumbers = document.querySelectorAll('.impact-number');

if (impactNumbers.length && !reduceMotion && 'IntersectionObserver' in window) {
    const impactObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) { return; }
            impactObserver.unobserve(entry.target);

            const el = entry.target;
            const statItem = el.closest('.home-impact-item, .impact-stat');
            if (statItem) {
                const statIcon = statItem.querySelector('.impact-icon');
                if (statIcon) { statIcon.classList.add('is-popped'); }
            }
            const match = el.textContent.trim().match(/^([^0-9]*)([0-9,]+)(.*)$/);
            if (!match) { return; }

            const prefix = match[1];
            const target = Number(match[2].replace(/,/g, ''));
            const suffix = match[3];
            const duration = 900;
            const start = performance.now();

            function stepCount(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(target * eased);
                el.textContent = prefix + current.toLocaleString() + suffix;
                if (progress < 1) {
                    requestAnimationFrame(stepCount);
                }
            }

            requestAnimationFrame(stepCount);
        });
    }, { threshold: 0.35 });

    impactNumbers.forEach(function (num) {
        impactObserver.observe(num);
    });
}

// ----- 7. Sticky header elevation, scroll progress bar, and Back-to-Top button -----
const siteHeader = document.querySelector('.site-header');
let progressBar = null;
if (siteHeader) {
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    siteHeader.appendChild(progressBar);
}

const backToTop = document.createElement('button');
backToTop.type = 'button';
backToTop.className = 'back-to-top';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.textContent = '↑';
backToTop.hidden = true;
document.body.appendChild(backToTop);

function updateScrollUI() {
    if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? Math.min((window.scrollY / docHeight) * 100, 100) : 0;
        progressBar.style.width = scrollPercent + '%';
    }
    backToTop.hidden = window.scrollY < 400;
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});

// ----- 8. Sequential U.S. Route Path Draw (Cities page) -----
const routeMapEl = document.querySelector('#us-route-map');
if (routeMapEl && !reduceMotion && 'IntersectionObserver' in window) {
    const featuredLegs = routeMapEl.querySelectorAll('.us-routes path:not([stroke-dasharray])');
    if (featuredLegs.length) {
        featuredLegs.forEach(function (leg) {
            const len = typeof leg.getTotalLength === 'function' ? leg.getTotalLength() : 0;
            if (len > 0) {
                leg.style.strokeDasharray = String(len);
                leg.style.strokeDashoffset = String(len);
                leg.classList.add('us-route-animated');
            }
        });

        const routeObserver = new IntersectionObserver(function (entries) {
            if (!entries.some(function (entry) { return entry.isIntersecting; })) { return; }
            featuredLegs.forEach(function (leg, index) {
                leg.style.transitionDelay = (index * 0.24) + 's';
                leg.style.strokeDashoffset = '0';
            });
            routeObserver.disconnect();
        }, { threshold: 0.25 });

        routeObserver.observe(routeMapEl);
    }
}

// ----- 9. Subtle 3D Perspective Tilt (Envelopes & Plan Cards) & Magnetic Buttons -----
const isFinePointer = window.matchMedia('(pointer: fine)').matches;
if (isFinePointer && !reduceMotion) {
    document.querySelectorAll('.city-card.postcard.city-letter, .plan-card').forEach(function (card) {
        card.classList.add('tilt-card');
        const isPlan = card.classList.contains('plan-card');
        const strength = isPlan ? 5 : 1.8;
        const persp = isPlan ? '900px' : '1200px';
        const lift = isPlan ? ' translateY(-4px)' : '';

        card.addEventListener('pointermove', function (event) {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            const rotateX = (-y * strength).toFixed(2);
            const rotateY = (x * strength).toFixed(2);
            card.style.transform = 'perspective(' + persp + ')' + lift + ' rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
        });
        card.addEventListener('pointerleave', function () {
            card.style.transform = '';
        });
    });

    document.querySelectorAll('.button').forEach(function (btn) {
        btn.addEventListener('pointermove', function (event) {
            const rect = btn.getBoundingClientRect();
            const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
            const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
            btn.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';
        });
        btn.addEventListener('pointerleave', function () {
            btn.style.transform = '';
        });
    });
}

// ----- 10. Animated Cost Breakdown Bar Fill (About page) -----
const costBar = document.querySelector('.cost-bar');
if (costBar && !reduceMotion && 'IntersectionObserver' in window) {
    costBar.classList.add('is-ready');
    const costObserver = new IntersectionObserver(function (entries) {
        if (!entries.some(function (entry) { return entry.isIntersecting; })) { return; }
        costBar.classList.remove('is-ready');
        costBar.classList.add('is-animated');
        costObserver.disconnect();
    }, { threshold: 0.35 });
    costObserver.observe(costBar);
}

// ----- 11. Plans page: pop-open card + confetti celebration when selecting a plan -----
const planSelectButtons = document.querySelectorAll('.plan-card a.button');
if (planSelectButtons.length && !reduceMotion) {
    planSelectButtons.forEach(function (btn) {
        btn.addEventListener('click', function (event) {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) { return; }
            event.preventDefault();

            const card = btn.closest('.plan-card');
            if (card) {
                card.classList.remove('is-popping');
                void card.offsetWidth;
                card.classList.add('is-popping');
            }

            const rect = btn.getBoundingClientRect();
            const originX = (rect.left + rect.width / 2) / window.innerWidth;
            const originY = (rect.top + rect.height / 2) / window.innerHeight;

            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 75,
                    spread: 80,
                    origin: { x: originX, y: originY },
                    disableForReducedMotion: true
                });
            }

            setTimeout(function () {
                window.location.href = btn.href;
            }, 520);
        });
    });
}

// ----- 12. Home hero: interactive dot-matrix spotlight & postmark scroll parallax -----
const homeHero = document.querySelector('.home-hero');
if (homeHero && !reduceMotion) {
    // Cursor-revealed gold dot matrix (desktop fine pointers only)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let pointerRaf = null;
        let lastX = -999;
        let lastY = -999;

        homeHero.addEventListener('mousemove', function (event) {
            const rect = homeHero.getBoundingClientRect();
            lastX = event.clientX - rect.left;
            lastY = event.clientY - rect.top;
            if (!pointerRaf) {
                pointerRaf = requestAnimationFrame(function () {
                    homeHero.style.setProperty('--mx', lastX.toFixed(1) + 'px');
                    homeHero.style.setProperty('--my', lastY.toFixed(1) + 'px');
                    pointerRaf = null;
                });
            }
        });

        homeHero.addEventListener('mouseleave', function () {
            if (pointerRaf) {
                cancelAnimationFrame(pointerRaf);
                pointerRaf = null;
            }
            homeHero.style.setProperty('--mx', '-999px');
            homeHero.style.setProperty('--my', '-999px');
        });
    }

    // Gentle scroll parallax on the faint postmark/route watermark
    let scrollRaf = null;
    window.addEventListener('scroll', function () {
        if (scrollRaf) { return; }
        scrollRaf = requestAnimationFrame(function () {
            const rect = homeHero.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) {
                homeHero.style.setProperty('--hero-scroll', String(Math.max(0, window.scrollY)));
            }
            scrollRaf = null;
        });
    }, { passive: true });
}

// ----- 13. Custom City Postmarks: ink-press stamp animation on scroll -----
const postmarkSeals = document.querySelectorAll('.envelope-postmark-img, .featured-postmark-img');
if (postmarkSeals.length && !reduceMotion && 'IntersectionObserver' in window) {
    const stampObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) { return; }
            entry.target.classList.add('is-stamped');
            stampObserver.unobserve(entry.target);
        });
    }, { threshold: 0.25 });

    postmarkSeals.forEach(function (seal) {
        stampObserver.observe(seal);
    });
}
