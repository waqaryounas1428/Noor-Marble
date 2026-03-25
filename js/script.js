/* ===================================
   NOOR MARBLE - MAIN ENTRY POINT
   Imports and initializes all components
   =================================== */

import { initNavigation }      from './components/navigation.js';
import { initFAQ }             from './components/faq.js';
import { initCounters }        from './components/counters.js';
import { initSmoothScroll, initScrollToTop } from './components/scroll.js';
import { initScrollAnimations, injectNotificationStyles } from './components/animations.js';
import { initContactForm }     from './components/contact-form.js';

document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initSmoothScroll();
    initScrollToTop();
    initScrollAnimations();
    injectNotificationStyles();
    initContactForm();
    initFAQ();
    initCounters();
});

console.log('%c Noor Marble Website ', 'background: #c0a062; color: white; font-size: 20px; padding: 10px;');
console.log('%c Crafted with Excellence ', 'background: #2c3e50; color: white; font-size: 14px; padding: 5px;');
