/* Main_v2.js */
document.addEventListener('DOMContentLoaded', function() {
    // 1. AOS Initialization
    AOS.init({
        duration: 1000,
        once: true,
        offset: 120,
    });

    // 2. Swiper Initialization (Hero)
    const heroSwiper = new Swiper('.swiper-hero', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.hero-pagination',
            clickable: true,
            renderBullet: function (index, className) {
                return '<span class="' + className + ' hero-dot"></span>';
            },
        },
        navigation: {
            nextEl: '.btn-next',
            prevEl: '.btn-prev',
        },
    });

    // 3. GSAP Marquee Animation
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        // Clone for infinite scroll
        const clone = marqueeContent.cloneNode(true);
        document.querySelector('.marquee-wrapper').appendChild(clone);

        gsap.to('.marquee-wrapper', {
            xPercent: -50,
            ease: 'none',
            duration: 30,
            repeat: -1
        });
    }

    // 4. GSAP ScrollTrigger (Welcome Section)
    gsap.registerPlugin(ScrollTrigger);

    // Set background image via JS to avoid inline style
    const welcomeBg = document.getElementById('welcome-bg-img');
    if (welcomeBg) {
        welcomeBg.style.backgroundImage = "url('/UserData/sjchsjch/Layouts/sjchsjch_Layout_temp/images/welcome_bg.jpg')";
    }

    const welcomeTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.welcome-sec',
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            pin: true
        }
    });

    // Step 1: Circle expands to Fullscreen + Overlay darkens
    welcomeTl.to('.welcome-img-layer', {
        width: '100vw',
        height: '100vh',
        borderRadius: 0,
        duration: 2,
        ease: 'power2.inOut'
    }, 0);

    welcomeTl.to('.welcome-overlay', {
        opacity: 0.6,
        duration: 2,
        ease: 'power2.inOut'
    }, 0);

    // Step 2: Cross fades out
    welcomeTl.to('.cross-layer', {
        opacity: 0,
        y: -50,
        duration: 1,
        ease: 'power2.inOut'
    }, 0);

    // Step 3: Text changes color (dark to white/offwhite)
    welcomeTl.to('.welcome-text-layer', {
        color: '#FAFAF8', // var(--color-offwhite)
        duration: 2
    }, 0);

    // Step 4: Buttons fade in
    welcomeTl.to('.icon-btn-group', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out'
    }, 2); // Starts after expansion (duration 2)

    // 5. Tippy.js Initialization (Tooltips)
    tippy('.icon-btn', {
        content: (reference) => reference.querySelector('.icon-label').textContent,
        placement: 'bottom',
        arrow: true,
        theme: 'light',
    });
});
