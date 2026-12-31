// 1. Select Form Elements

const contactForm = document.querySelector('.contact-form');
const formStatus = document.querySelector('.form-status');
const submitButton = contactForm.querySelector('button[type="submit"]');

// 2. Handle Form Submission

contactForm.addEventListener('submit', async event => {
   event.preventDefault();
   if (submitButton.disabled) return;
   submitButton.disabled = true;
   submitButton.textContent = 'Sending...';
   formStatus.hidden = true;

   const formData = new FormData(contactForm);

   try {
      const response = await fetch(contactForm.action, {
         method: 'POST',
         body: formData,
         headers: {
            Accept: 'application/json',
         },
      });

      if (response.ok) {
         formStatus.textContent =
            'Thank you for reaching out! Your message has been sent successfully.';
         formStatus.hidden = false;
         formStatus.className = 'form-status success';

         contactForm.reset();
      } else {
         formStatus.textContent =
            'Unable to send your message. Please try again.';
         formStatus.hidden = false;
         formStatus.className = 'form-status error';
      }
   } catch (error) {
      console.error('Form submission failed:', error);

      formStatus.textContent =
         'Unable to connect. Please check your internet connection and try again.';
      formStatus.hidden = false;
      formStatus.className = 'form-status error';
   } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Send Message';
   }
});
