document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. BILINGUAL LANGUAGE SWITCHER
       ========================================== */
    const langToggle = document.getElementById('langToggle');
    const docHtml = document.documentElement;

    langToggle.addEventListener('click', () => {
        if (document.body.classList.contains('lang-it')) {
            document.body.classList.remove('lang-it');
            document.body.classList.add('lang-en');
            docHtml.setAttribute('lang', 'en');
        } else {
            document.body.classList.remove('lang-en');
            document.body.classList.add('lang-it');
            docHtml.setAttribute('lang', 'it');
        }
    });

    /* ==========================================
       2. STICKY NAVBAR ON SCROLL
       ========================================== */
    const navbar = document.querySelector('.navbar-wrapper');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================
       3. MOBILE NAVIGATION MENU (HAMBURGER)
       ========================================== */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    function toggleMobileMenu() {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scrolling when mobile menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    hamburgerBtn.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });


    /* ==========================================
       4. RESTAURANT AREAS SLIDER / CAROUSEL
       ========================================== */
    const carouselTrack = document.getElementById('carouselTrack');
    const slides = Array.from(carouselTrack.children);
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    let currentSlideIndex = 0;

    // Get number of visible slides based on screen width
    function getVisibleSlidesCount() {
        const width = window.innerWidth;
        if (width >= 992) return 3; // Desktop
        if (width >= 768) return 2; // Tablet
        return 1; // Mobile
    }

    function updateCarousel() {
        const visibleCount = getVisibleSlidesCount();
        const maxIndex = Math.max(0, slides.length - visibleCount);
        
        // Boundaries checks
        if (currentSlideIndex > maxIndex) {
            currentSlideIndex = maxIndex;
        }
        if (currentSlideIndex < 0) {
            currentSlideIndex = 0;
        }

        // Calculate offset percentage
        const slideWidth = slides[0].getBoundingClientRect().width;
        const gap = 32; // Gap of 2rem in pixels
        const offset = currentSlideIndex * (slideWidth + gap);
        
        carouselTrack.style.transform = `translateX(-${offset}px)`;

        // Toggle buttons visibility based on boundary
        prevBtn.style.opacity = currentSlideIndex === 0 ? '0.3' : '1';
        prevBtn.style.pointerEvents = currentSlideIndex === 0 ? 'none' : 'auto';
        
        nextBtn.style.opacity = currentSlideIndex === maxIndex ? '0.3' : '1';
        nextBtn.style.pointerEvents = currentSlideIndex === maxIndex ? 'none' : 'auto';
    }

    // Carousel Event Listeners
    nextBtn.addEventListener('click', () => {
        const visibleCount = getVisibleSlidesCount();
        const maxIndex = slides.length - visibleCount;
        if (currentSlideIndex < maxIndex) {
            currentSlideIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            updateCarousel();
        }
    });

    // Resize listener to recalculate slide offsets
    window.addEventListener('resize', updateCarousel);
    
    // Initial calculation
    setTimeout(updateCarousel, 200);


    /* ==========================================
       5. RESERVATION MODAL LOGIC
       ========================================== */
    const bookingModal = document.getElementById('bookingModal');
    const modalClose = document.getElementById('modalClose');
    const successClose = document.getElementById('successClose');
    const bookingForm = document.getElementById('bookingForm');
    const modalFormBody = document.getElementById('modalFormBody');
    const modalSuccessBody = document.getElementById('modalSuccessBody');
    const reserveTriggers = document.querySelectorAll('.reserve-trigger');

    // Display fields in confirmation screen
    const confirmEmailDisplay = document.getElementById('confirmEmailDisplay');
    const confirmDateVal = document.getElementById('confirmDateVal');
    const confirmTimeVal = document.getElementById('confirmTimeVal');
    const confirmGuestsVal = document.getElementById('confirmGuestsVal');
    const confirmAreaVal = document.getElementById('confirmAreaVal');

    // Set default date input in reservation form to tomorrow
    const bookDateInput = document.getElementById('bookDate');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    bookDateInput.value = tomorrow.toISOString().split('T')[0];
    bookDateInput.min = new Date().toISOString().split('T')[0]; // Can't book past dates

    function openBookingModal(e) {
        if (e) e.preventDefault();
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeBookingModal() {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset states after animations fade out
        setTimeout(() => {
            bookingForm.reset();
            // Reset date input to default
            bookDateInput.value = tomorrow.toISOString().split('T')[0];
            modalFormBody.style.display = 'block';
            modalSuccessBody.style.display = 'none';
        }, 400);
    }

    reserveTriggers.forEach(trigger => {
        trigger.addEventListener('click', openBookingModal);
    });

    modalClose.addEventListener('click', closeBookingModal);
    successClose.addEventListener('click', closeBookingModal);

    // Close on clicking outside the card
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeBookingModal();
        }
    });

    // Handle Form Submission (Mock API call)
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Fetch values
        const name = document.getElementById('bookName').value;
        const phone = document.getElementById('bookPhone').value;
        const email = document.getElementById('bookEmail').value;
        const date = document.getElementById('bookDate').value;
        const time = document.getElementById('bookTime').value;
        const guests = document.getElementById('bookGuests').value;
        const areaSelect = document.getElementById('bookArea');
        const areaText = areaSelect.options[areaSelect.selectedIndex].text;

        // Populate Success Screen values
        confirmEmailDisplay.textContent = email;
        confirmDateVal.textContent = date;
        confirmTimeVal.textContent = time;
        confirmGuestsVal.textContent = guests;
        confirmAreaVal.textContent = areaText;

        // Transition from Form to Success screen
        modalFormBody.style.display = 'none';
        modalSuccessBody.style.display = 'flex';
    });


    /* ==========================================
       6. IMAGE GALLERY LIGHTBOX LOGIC
       ========================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentGalleryIndex = 0;

    // Get list of image sources
    const galleryImages = Array.from(galleryItems).map(item => item.querySelector('img').src);

    function openLightbox(index) {
        currentGalleryIndex = index;
        lightboxImg.src = galleryImages[currentGalleryIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        if (!navMenu.classList.contains('active') && !bookingModal.classList.contains('active')) {
            document.body.style.overflow = '';
        }
    }

    function showPrevImage() {
        currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentGalleryIndex];
    }

    function showNextImage() {
        currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentGalleryIndex];
    }

    // Attach click events to gallery grid items
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        showPrevImage();
    });
    lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        showNextImage();
    });

    // Close on overlay clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
    });

});
