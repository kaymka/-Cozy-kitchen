document.addEventListener('DOMContentLoaded', function() {

    function scrollToBookingForm(event) {
        event.preventDefault();

        const form = document.getElementById('booking-form');

        if (!form) {
            return console.error('Элемент с id="booking-form" не найден на странице');
        }

        const formRect = form.getBoundingClientRect();
        const currentScroll = window.scrollY;
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = currentScroll + formRect.top - headerHeight - 20;

        console.log('Прокрутка к форме');
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }

    const targets = document.querySelectorAll('a[href="#booking-form"], [data-scroll-to="#booking-form"]');
    console.log('Найдено элементов:', targets.length);
    targets.forEach(target => {
        target.addEventListener('click', scrollToBookingForm);
    });

    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            if (!content) return;

            content.hidden = !content.hidden;

            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded)
        });
    });

    const track = document.querySelector('.slider-track');
    const slides = Array.from(document.querySelectorAll('.slider-slide'));
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    const dots = Array.from(document.querySelectorAll('.dot'));

    function getSlidesPerView() {
        if (window.innerWidth <= 475) return 1;
        return 3;
    }

    function getSlideWidth() {
        const slide = slides[0];
        return slide.offsetWidth;
    }

    function getGap() {
        const trackStyle = getComputedStyle(track);
        return parseInt(trackStyle.gap) || 16;
    }

    function getMaxIndex() {
        const slidesPerView = getSlidesPerView();
        return slides.length - slidesPerView;
    }

    let currentIndex = 0;

    function updateSlider() {
        const slidesPerView = getSlidesPerView();
        const slideWidth = getSlideWidth();
        const gap = getGap();

        const maxIndex = slides.length - slidesPerView;
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        const offset = -(currentIndex * (slideWidth + gap));
        track.style.transform = `translateX(${offset}px)`;

        dots.forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function nextSlide() {
        const maxIndex = getMaxIndex();
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateSlider();
        }
    }

    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateSlider();
        });
    });

    const sliderSection = document.querySelector('.slider');

    function handleKeyboardNavigation(event) {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            prevSlide();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            nextSlide();
        }
    }

    if (sliderSection) {
        sliderSection.addEventListener('keydown', handleKeyboardNavigation);
    }

    window.addEventListener('resize', () => {
        updateSlider();
    });

    updateSlider();

    const form = document.getElementById('booking-form-element');
    const modal = document.getElementById('success-modal');
    const modalCloseBtn = document.querySelector('.modal-btn');
    const modalOverlay = document.querySelector('.modal-overlay');

    function cleanPhone(phone) {
        return phone.replace(/\D/g, '');
    }

    function validateForm() {
        const firstName = document.getElementById('first-name');
        const lastName = document.getElementById('last-name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');

        if (!firstName.value.trim()) {
            alert('Пожалуйста, заполните поле "Имя"');
            firstName.style.borderColor = '#C45C3E';
            firstName.focus();
            return false;
        }

        if (!lastName.value.trim()) {
            alert('Пожалуйста, заполните поле "Фамилия"');
            lastName.style.borderColor = '#C45C3E';
            lastName.focus();
            return false;
        }

        const emailValue = email.value.trim();
        if (!emailValue || !emailValue.includes('@') || !emailValue.includes('.')) {
            alert('Пожалуйста, введите корректный Email');
            email.style.borderColor = '#C45C3E';
            email.focus();
            return false;
        }

        const phoneValue = phone.value.trim();
        const phoneDigits = cleanPhone(phoneValue);
        if (!phoneValue || phoneDigits.length < 10) {
            alert('Пожалуйста, введите корректный номер телефона (минимум 10 цифр)');
            phone.style.borderColor = '#C45C3E';
            phone.focus();
            return false;
        }

        return true;
    }

    const formInputs = document.querySelectorAll('.form-input');

    formInputs.forEach(input => {
        input.addEventListener('input', function() {
            this.style.borderColor = '';
        });
    });

    function resetForm() {
        form.reset();

        const inputs = document.querySelectorAll('.form-input');
        inputs.forEach(input => {
            input.style.borderColor = '';
        });
    }

    function showModal() {
        if (modal) {
            modal.hidden = false;
            document.body.style.overflow = 'hidden';
        }
    }

    function hideModal() {
        if (modal) {
            modal.hidden = true;
            document.body.style.overflow = '';
        }
    }

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();

            if (validateForm()) {
                showModal();
                resetForm();
            }
        });
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', hideModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(event) {
            if (event.target === modalOverlay) {
                hideModal();
            }
        });
    }

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal && !modal.hidden) {
            hideModal();
        }
    });



})();