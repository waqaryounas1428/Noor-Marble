/* ===================================
   COUNTER ANIMATION COMPONENT
   Animates stat numbers when section scrolls into view
   =================================== */

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

export function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.statistics');
    if (!statsSection) return;

    let hasAnimated = false;

    new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach(counter => {
                    animateCounter(counter, parseInt(counter.getAttribute('data-target')));
                });
            }
        });
    }, { threshold: 0.5 }).observe(statsSection);
}
