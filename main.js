// ===== NAVBAR MOBILE TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
  function buildGmailComposeUrl(to, subject, body) {
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: to,
      su: subject,
      body: body,
    });

    return 'https://mail.google.com/mail/?' + params.toString();
  }

  function buildMailtoUrl(to, subject, body) {
    const params = new URLSearchParams({
      subject: subject,
      body: body,
    });

    return 'mailto:' + to + '?' + params.toString();
  }

  function openShareEmail(to, subject, body) {
    const gmailUrl = buildGmailComposeUrl(to, subject, body);
    const gmailWindow = window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    if (!gmailWindow) {
      window.location.href = buildMailtoUrl(to, subject, body);
    }
  }

  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function() {
      mobileMenu.classList.toggle('open');
      const icon = hamburger.querySelector('svg');
      if (mobileMenu.classList.contains('open')) {
        icon.innerHTML = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
      } else {
        icon.innerHTML = '<line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line>';
      }
    });

    mobileMenu.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        mobileMenu.classList.remove('open');
        const icon = hamburger.querySelector('svg');
        icon.innerHTML = '<line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line>';
      });
    });
  }

  const revealItems = document.querySelectorAll('.reveal-up');
  if (revealItems.length) {
    const revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(function(item) {
      revealObserver.observe(item);
    });
  }

  // ===== SERVICES ACCORDION =====
  const serviceItems = document.querySelectorAll('.service-item');
  serviceItems.forEach(function(item) {
    const header = item.querySelector('.service-header');
    const details = item.querySelector('.service-details');
    const toggle = item.querySelector('.service-toggle svg');
    
    if (header && details) {
      header.addEventListener('click', function() {
        const isOpen = details.classList.contains('open');
        // Close all
        document.querySelectorAll('.service-details').forEach(function(d) { d.classList.remove('open'); });
        document.querySelectorAll('.service-toggle svg').forEach(function(s) { s.style.transform = 'rotate(0deg)'; });
        // Open clicked if was closed
        if (!isOpen) {
          details.classList.add('open');
          if (toggle) toggle.style.transform = 'rotate(180deg)';
        }
      });
    }
  });

  // ===== BOOKING WIZARD =====
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    let currentStep = 1;
    const bookingSuccess = document.getElementById('booking-success');
    const bookingMessage = bookingSuccess ? bookingSuccess.querySelectorAll('.text-body') : [];
    const defaultBookingMessage = bookingMessage.length > 1 ? bookingMessage[1].innerHTML : '';
    
    window.goToStep = function(step) {
      // Validate before advancing
      if (step > currentStep) {
        if (currentStep === 1) {
          const name = document.getElementById('book-name').value;
          const email = document.getElementById('book-email').value;
          if (!name || !email) { alert('Please fill in your name and email.'); return; }
        }
        if (currentStep === 2) {
          const event = document.getElementById('book-event').value;
          if (!event) { alert('Please select an event.'); return; }
        }
      }
      
      currentStep = step;
      // Update steps display
      document.querySelectorAll('.form-step').forEach(function(s) { s.classList.remove('active'); });
      document.getElementById('step-' + step).classList.add('active');
      // Update progress
      for (var i = 1; i <= 3; i++) {
        var circle = document.getElementById('circle-' + i);
        var line = document.getElementById('line-' + i);
        if (circle) { circle.className = 'step-circle ' + (i <= step ? 'active' : 'inactive'); }
        if (line) { line.className = 'step-line ' + (i < step ? 'active' : 'inactive'); }
      }
      // Update summary on step 3
      if (step === 3) {
        document.getElementById('summary-name').textContent = document.getElementById('book-name').value;
        document.getElementById('summary-event').textContent = document.getElementById('book-event').value;
        document.getElementById('summary-participants').textContent = document.getElementById('book-participants').value;
      }
    };

    window.submitBooking = function(e) {
      e.preventDefault();
      var name = document.getElementById('book-name').value;
      var email = document.getElementById('book-email').value;
      var phone = document.getElementById('book-phone').value || 'Not provided';
      var event = document.getElementById('book-event').value;
      var preferredDate = document.getElementById('book-date').value || 'Flexible';
      var participants = document.getElementById('book-participants').value || '1';
      var accessibilityNeeds = document.getElementById('book-needs').value || 'None specified';
      var bookingSubject = 'Booking request: ' + event;
      var bookingBody = [
        'Hello Wellbeing Hub,',
        '',
        'I would like to book the following event:',
        '',
        'Event: ' + event,
        'Preferred date: ' + preferredDate,
        'Participants: ' + participants,
        'Accessibility requirements: ' + accessibilityNeeds,
        '',
        'My details:',
        'Name: ' + name,
        'Email: ' + email,
        'Phone: ' + phone,
      ].join('\n');

      openShareEmail('hello@wellbeinghub.org', bookingSubject, bookingBody);
      
      document.getElementById('booking-form').style.display = 'none';
      document.querySelector('.progress-steps').style.display = 'none';
      var success = document.getElementById('booking-success');
      success.style.display = 'block';
      document.getElementById('confirm-name').textContent = name;
      document.getElementById('confirm-email').textContent = email;
      document.getElementById('confirm-event').textContent = event;
      if (bookingMessage.length > 1) {
        bookingMessage[1].innerHTML = 'A Gmail draft has been opened for <strong>' + event + '</strong>. Send it to complete your request.';
      }
    };

    window.resetBooking = function() {
      document.getElementById('booking-form').style.display = 'block';
      document.getElementById('booking-form').reset();
      document.querySelector('.progress-steps').style.display = 'flex';
      document.getElementById('booking-success').style.display = 'none';
      if (bookingMessage.length > 1) {
        bookingMessage[1].innerHTML = defaultBookingMessage;
      }
      window.goToStep(1);
    };
  }

  // ===== CONTACT FORM =====
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var contactSuccessText = document.querySelector('#contact-success .text-body');
    var defaultContactSuccessText = contactSuccessText ? contactSuccessText.textContent : '';
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var firstName = contactForm.querySelector('input[type="text"]').value;
      var lastName = contactForm.querySelectorAll('input[type="text"]')[1].value;
      var email = contactForm.querySelector('input[type="email"]').value;
      var subjectField = contactForm.querySelector('select').value || 'General Enquiry';
      var message = contactForm.querySelector('textarea').value;
      var fullName = (firstName + ' ' + lastName).trim();
      var contactSubject = 'Contact request: ' + subjectField;
      var contactBody = [
        'Hello Wellbeing Hub,',
        '',
        'Please see my enquiry below.',
        '',
        'Name: ' + fullName,
        'Email: ' + email,
        'Subject: ' + subjectField,
        '',
        'Message:',
        message,
      ].join('\n');

      openShareEmail('hello@wellbeinghub.org', contactSubject, contactBody);
      contactForm.style.display = 'none';
      document.getElementById('contact-success').style.display = 'block';
      if (contactSuccessText) {
        contactSuccessText.textContent = 'A Gmail draft has been opened with your message. Send it when you are ready.';
      }
    });
    window.resetContact = function() {
      contactForm.style.display = 'block';
      contactForm.reset();
      document.getElementById('contact-success').style.display = 'none';
      if (contactSuccessText) {
        contactSuccessText.textContent = defaultContactSuccessText;
      }
    };
  }
});
