document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('mainNavbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksList = document.getElementById('navLinksList');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');

    /* ==========================================================================
       1. Scroll Effect Management
       ========================================================================== */
    const handleNavbarScroll = () => {
        // Adds background color and changes padding when page scrolls past 50px
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    /* ==========================================================================
       2. Active Link Highlighting on Scroll (Intersection Observer)
       ========================================================================== */
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Triggers when the section takes up the middle viewport area
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                // Cycle links and visually flag the item active matching the current section
                navItems.forEach(item => {
                    if (item.getAttribute('href') === `#${activeId}`) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    // Attach observer to each layout section element
    sections.forEach(section => sectionObserver.observe(section));

    /* ==========================================================================
       3. Mobile Responsive Toggle Panel
       ========================================================================== */
    const toggleMobileMenu = () => {
        navLinksList.classList.toggle('mobile-open');
        mobileMenuBtn.classList.toggle('open');
    };

    // Collapse panel safely when selecting a page target destination link
    const closeMobileMenu = () => {
        navLinksList.classList.remove('mobile-open');
        mobileMenuBtn.classList.remove('open');
    };

    /* ==========================================================================
       4. Event Listeners Initializations
       ========================================================================== */
    window.addEventListener('scroll', handleNavbarScroll);
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    navItems.forEach(item => {
        item.addEventListener('click', closeMobileMenu);
    });

    // Run initial scroll check on layout generation step
    handleNavbarScroll();
});