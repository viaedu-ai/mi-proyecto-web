/* ============================================
   ViaEdu — Complete Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // --- Scroll Progress Bar ---
    const scrollProgress = document.getElementById('scrollProgress');

    // --- Navbar ---
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // --- Urgency Banner ---
    const urgencyBanner = document.getElementById('urgencyBanner');
    const closeBanner = document.getElementById('closeBanner');

    // --- FAQ ---
    const faqItems = document.querySelectorAll('.faq-item');

    // --- Comparison Table ---
    const toggleComparison = document.getElementById('toggleComparison');
    const comparisonTable = document.getElementById('comparisonTable');

    // --- Modal ---
    const modalOverlay = document.getElementById('diagnosticModal');
    const closeModal = document.getElementById('closeModal');
    const openModalBtns = document.querySelectorAll('.open-modal');
    const navCta = document.getElementById('navCta');

    // --- Cookie Banner ---
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptCookies = document.getElementById('acceptCookies');

    // --- Simulator ---
    const simCity = document.getElementById('simCity');
    const simResult = document.getElementById('simResult');

    // ============================================
    // 1. SCROLL PROGRESS BAR
    // ============================================
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = progress + '%';
    }

    // ============================================
    // 2. NAVBAR SCROLL BEHAVIOR
    // ============================================
    function handleNavbarScroll() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Combined scroll handler
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateScrollProgress();
                handleNavbarScroll();
                ticking = false;
            });
            ticking = true;
        }
    });

    // ============================================
    // 3. MOBILE MENU
    // ============================================
    function openMobileMenu() {
        hamburger.classList.add('active');
        mobileMenu.classList.add('open');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    mobileOverlay.addEventListener('click', closeMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // ============================================
    // 4. URGENCY BANNER
    // ============================================
    if (closeBanner) {
        closeBanner.addEventListener('click', () => {
            urgencyBanner.classList.add('hidden');
            navbar.classList.remove('has-banner');
        });
    }

    // ============================================
    // 5. INTERSECTION OBSERVER — FADE IN ANIMATIONS
    // ============================================
    const fadeEls = document.querySelectorAll('.fade-in');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    fadeEls.forEach(el => fadeObserver.observe(el));

    // ============================================
    // 6. ANIMATED COUNTER
    // ============================================
    const counters = document.querySelectorAll('.counter-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    function animateCounter(el) {
        const target = parseInt(el.dataset.target, 10);
        const duration = 1500;
        const start = performance.now();

        function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    }

    // ============================================
    // 7. FAQ ACCORDION
    // ============================================
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all others
            faqItems.forEach(other => {
                if (other !== item) other.classList.remove('open');
            });

            // Toggle current
            item.classList.toggle('open', !isOpen);
            question.setAttribute('aria-expanded', !isOpen);
        });
    });

    // ============================================
    // 8. COMPARISON TABLE TOGGLE
    // ============================================
    if (toggleComparison && comparisonTable) {
        toggleComparison.addEventListener('click', () => {
            const isOpen = comparisonTable.classList.contains('open');
            comparisonTable.classList.toggle('open');
            toggleComparison.textContent = isOpen
                ? 'Ver comparación detallada de todos los paquetes →'
                : 'Ocultar comparación ←';
        });
    }

    // ============================================
    // 9. DIAGNOSTIC MODAL
    // ============================================
    function openDiagnosticModal(e) {
        if (e) e.preventDefault();
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeDiagnosticModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', openDiagnosticModal);
    });

    if (navCta) {
        navCta.addEventListener('click', openDiagnosticModal);
    }

    if (closeModal) {
        closeModal.addEventListener('click', closeDiagnosticModal);
    }

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeDiagnosticModal();
    });

    // Close modal on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDiagnosticModal();
            closeMobileMenu();
        }
    });

    // Diagnostic form submit
    const diagnosticForm = document.getElementById('diagnosticForm');
    if (diagnosticForm) {
        diagnosticForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Show confirmation
            const content = modalOverlay.querySelector('.modal-content');
            content.innerHTML = `
        <div style="text-align: center; padding: 3rem 1rem;">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
          <h2 style="margin-bottom: 0.5rem;">¡Solicitud enviada!</h2>
          <p style="color: var(--color-text-secondary); margin-bottom: 1.5rem;">
            Nos pondremos en contacto contigo en las próximas 24 horas para agendar tu diagnóstico gratuito.
          </p>
          <button class="btn btn-primary" onclick="document.getElementById('diagnosticModal').classList.remove('active'); document.body.style.overflow = '';">Cerrar</button>
        </div>
      `;
        });
    }

    // Email form submit
    const emailForm = document.getElementById('emailForm');
    if (emailForm) {
        emailForm.addEventListener('submit', (e) => {
            e.preventDefault();
            emailForm.innerHTML = `
        <div style="text-align: center; padding: 1rem 0;">
          <div style="font-size: 2rem; margin-bottom: 0.5rem;">✉️</div>
          <p style="color: rgba(255,255,255,0.8);">¡Listo! Te enviaremos la información a tu email.</p>
        </div>
      `;
        });
    }

    // ============================================
    // 10. COOKIE BANNER
    // ============================================
    const cookiesAccepted = localStorage.getItem('viaedu-cookies');

    if (!cookiesAccepted) {
        setTimeout(() => {
            cookieBanner.classList.add('visible');
        }, 2000);
    }

    if (acceptCookies) {
        acceptCookies.addEventListener('click', () => {
            cookieBanner.classList.remove('visible');
            cookieBanner.classList.add('hidden');
            localStorage.setItem('viaedu-cookies', 'true');
        });
    }

    // ============================================
    // 11. COST SIMULATOR
    // ============================================
    const simulatorInputs = document.querySelectorAll('#simulador input[type="radio"], #simCity');

    simulatorInputs.forEach(input => {
        input.addEventListener('change', calculateCost);
    });

    function calculateCost() {
        const city = simCity.value;
        const uniType = document.querySelector('input[name="uniType"]:checked')?.value;
        const duration = document.querySelector('input[name="duration"]:checked')?.value;
        const housing = document.querySelector('input[name="housing"]:checked')?.value;

        if (!city || !uniType || !duration || !housing) return;

        // Show result
        simResult.classList.add('visible');

        // Cost data (realistic ranges)
        const tuitionData = {
            publica: { min: 800, max: 2500 },
            privada: { min: 5000, max: 15000 },
            nosabe: { min: 800, max: 15000 }
        };

        const rentData = {
            madrid: { min: 450, max: 750 },
            barcelona: { min: 450, max: 700 },
            valencia: { min: 300, max: 500 },
            sevilla: { min: 280, max: 450 },
            malaga: { min: 300, max: 500 },
            otra: { min: 250, max: 450 }
        };

        const tuition = tuitionData[uniType] || tuitionData.nosabe;
        const rent = housing === 'si' ? { min: 0, max: 0 } : (rentData[city] || rentData.otra);
        const food = { min: 250, max: 400 };
        const tramites = { min: 350, max: 600 };
        const viaedu = { min: 800, max: 1800 };

        // Calculate annual
        const rentAnnual = { min: rent.min * 12, max: rent.max * 12 };
        const foodAnnual = { min: food.min * 12, max: food.max * 12 };

        const totalMin = tuition.min + rentAnnual.min + foodAnnual.min + tramites.min + viaedu.min;
        const totalMax = tuition.max + rentAnnual.max + foodAnnual.max + tramites.max + viaedu.max;

        // Update display
        document.getElementById('resMatricula').textContent = `${fmt(tuition.min)} – ${fmt(tuition.max)} €/año`;
        document.getElementById('resAlojamiento').textContent = housing === 'si'
            ? 'Incluido (familiar)'
            : `${fmt(rent.min)} – ${fmt(rent.max)} €/mes`;
        document.getElementById('resManut').textContent = `${fmt(food.min)} – ${fmt(food.max)} €/mes`;
        document.getElementById('resTramites').textContent = `${fmt(tramites.min)} – ${fmt(tramites.max)} €`;
        document.getElementById('resViaEdu').textContent = `${fmt(viaedu.min)} – ${fmt(viaedu.max)} €`;
        document.getElementById('resTotal').textContent = `${fmt(totalMin)} – ${fmt(totalMax)} €`;

        // Smooth scroll to result
        simResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function fmt(n) {
        return n.toLocaleString('es-ES');
    }

    // ============================================
    // 12. SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
