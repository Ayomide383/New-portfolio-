        /*=============== SHOW/HIDE MOBILE MENU ===============*/
        const navMenu = document.getElementById('nav-menu'),
          navToggle = document.getElementById('nav-toggle'),
          navClose = document.getElementById('nav-close');
        
        /* Show menu */
        if (navToggle) {
          navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
          });
        }
        
        /* Hide menu */
        if (navClose) {
          navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
          });
        }
        
        /*=============== REMOVE MENU ON LINK CLICK (MOBILE) ===============*/
        const navLinks = document.querySelectorAll('.nav__link');
        
        function linkAction() {
          const navMenu = document.getElementById('nav-menu');
          // When we click on each nav__link, we remove the show-menu class
          navMenu.classList.remove('show-menu');
        }
        navLinks.forEach(n => n.addEventListener('click', linkAction));
        
        /*=============== ADD STICKY HEADER ON SCROLL ===============*/
        function scrollHeader() {
          const header = document.getElementById('header');
          // When the scroll is greater than 80 viewport height, add the sticky-header class
          if (this.scrollY >= 80) {
            header.classList.add('sticky-header');
          } else {
            header.classList.remove('sticky-header');
          }
        }
        window.addEventListener('scroll', scrollHeader);
        
        /*=============== SHOW SCROLL-TO-TOP BUTTON ===============*/
        function scrollUp() {
          const scrollUp = document.getElementById('scroll-up');
          // When the scroll is higher than 500 viewport height, add the show-scroll class
          if (this.scrollY >= 500) {
            scrollUp.classList.add('show-scroll');
          } else {
            scrollUp.classList.remove('show-scroll');
          }
        }
        window.addEventListener('scroll', scrollUp);
        
        /*=============== ACTIVE NAV LINK HIGHLIGHT ON SCROLL ===============*/
        const sections = document.querySelectorAll('section[id]');
        
        function scrollActive() {
          const scrollY = window.pageYOffset;
          
          sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 58; // 58px offset for header
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
              document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link');
            } else {
              document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link');
            }
          });
        }
        window.addEventListener('scroll', scrollActive);
        
        /*=============== SCROLL REVEAL ANIMATIONS ===============*/
        const sr = ScrollReveal({
          origin: 'top',
          distance: '60px',
          duration: 2500,
          delay: 300,
          // reset: true // Uncomment to repeat animations on scroll
        });
        
        sr.reveal(`.home__content, .footer__container`);
        sr.reveal(`.home__image-container`, { delay: 500, origin: 'bottom' });
        sr.reveal(`.about__img, .contact__form`, { origin: 'left' });
        sr.reveal(`.about__data, .contact__content`, { origin: 'right' });
        sr.reveal(`.skills__content, .services__card, .project__card`, { interval: 100 });
        
        
        /*=============== EMAILJS CONTACT FORM ===============*/
        const contactForm = document.getElementById('contact-form');
        const contactMessage = document.getElementById('contact-message');
        
        const sendEmail = (e) => {
          e.preventDefault(); // Don't submit the form
          
          // Show loading message
          contactMessage.textContent = 'Sending...';
          contactMessage.classList.remove('color-success', 'color-error');
          
          // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', '#contact-form', 'YOUR_PUBLIC_KEY')
          emailjs.sendForm('service_6t1r27m', 'template_1c8182l', '#contact-form', 'ZuCSBvgmsOfJESqns')
            .then(() => {
              // Show success message
              contactMessage.textContent = 'Message sent successfully! ✅';
              contactMessage.classList.add('color-success');
              
              // Clear form fields
              contactForm.reset();
              
              // Remove message after 5 seconds
              setTimeout(() => {
                contactMessage.textContent = '';
              }, 5000);
              
            }, (error) => {
              // Show error message
              contactMessage.textContent = 'Error sending message. ❌';
              contactMessage.classList.add('color-error');
              console.log('EMAILJS ERROR:', error);
            });
        };
        
        contactForm.addEventListener('submit', sendEmail);