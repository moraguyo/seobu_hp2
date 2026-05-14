/* layout.main.js */
document.addEventListener('DOMContentLoaded', function() {
    // 1. Welcome Section Scroll Animations (main2)
    const main2 = document.querySelector('#main2');
    if (main2) {
        const abstractBg = main2.querySelector('.abstract-bg');
        const overlay = main2.querySelector('.overlay');
        const crossIcon = main2.querySelector('.cross-icon');
        const textLayer = main2.querySelector('.text-layer');
        const buttonGroup = main2.querySelector('.button-group');

        window.addEventListener('scroll', function() {
            const rect = main2.getBoundingClientRect();
            const scrollProgress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));

            // 0% -> 40% (0.0 to 0.4)
            if (scrollProgress <= 0.4) {
                const p = scrollProgress / 0.4;

                // Image Scale & Radius
                const width = 20 + (80 * p);
                const height = 20 + (80 * p);
                const radius = 9999 * (1 - p);

                abstractBg.style.width = width + 'vw';
                abstractBg.style.height = (20 + 80 * p) + (p > 0.4 ? 'vh' : 'vw'); // simplified approach
                // To be more precise with React logic:
                if (p < 1) {
                    abstractBg.style.height = (20 + (window.innerHeight/window.innerWidth * 100 - 20) * p) + 'vw';
                    if (width >= 100) abstractBg.style.width = '100vw';
                } else {
                   abstractBg.style.width = '100vw';
                   abstractBg.style.height = '100vh';
                }

                // Radius
                abstractBg.style.borderRadius = radius + 'px';

                // Overlay
                overlay.style.opacity = p * 0.6;

                // Cross
                crossIcon.style.opacity = 1 - (scrollProgress / 0.2);
                crossIcon.style.transform = `translateY(${8 - 8*p}vh)`;

                // Text
                const textY = -10 + (2 * p);
                textLayer.style.transform = `translateY(${textY}vh)`;
                textLayer.style.color = p > 0.5 ? '#fafaf8' : '#2c302e';
            } else {
                // p > 0.4
                abstractBg.style.width = '100vw';
                abstractBg.style.height = '100vh';
                abstractBg.style.borderRadius = '0';
                overlay.style.opacity = 0.6;
                crossIcon.style.opacity = 0;
                textLayer.style.color = '#fafaf8';
                textLayer.style.transform = `translateY(-8vh)`;
            }

            // Buttons Fade (0.4 -> 0.6)
            if (scrollProgress >= 0.4 && scrollProgress <= 0.6) {
                const pBtn = (scrollProgress - 0.4) / 0.2;
                buttonGroup.style.opacity = pBtn;
                buttonGroup.style.transform = `translateY(${20 * (1 - pBtn)}px)`;
            } else if (scrollProgress > 0.6) {
                buttonGroup.style.opacity = 1;
                buttonGroup.style.transform = `translateY(0)`;
            } else {
                buttonGroup.style.opacity = 0;
                buttonGroup.style.transform = `translateY(20px)`;
            }
        });
    }

    // 2. Swiper Initialization (if any)
    // The main1 slider is handled by CMS Widget, but if there were other swipers:
    /*
    const sermonSwiper = new Swiper('.sermon-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        breakpoints: {
            768: { slidesPerView: 3 }
        }
    });
    */
});
