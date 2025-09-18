// Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "fountain-of-grace.firebaseapp.com",
  projectId: "fountain-of-grace",
  storageBucket: "fountain-of-grace.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get Firestore instance
const db = firebase.firestore();

// Form submission handlers
document.addEventListener('DOMContentLoaded', function() {
  // Newsletter subscription form (main page)
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      
      // Save to Firestore
      db.collection('newsletter_subscribers').add({
        email: email,
        subscribed_at: new Date()
      })
      .then(() => {
        alert('Thank you for subscribing to our newsletter!');
        newsletterForm.reset();
      })
      .catch(error => {
        console.error('Error adding subscriber: ', error);
        alert('There was an error. Please try again later.');
      });
    });
  }

  // Footer newsletter form (all pages)
  const footerNewsletterForm = document.getElementById('footer-newsletter-form');
  if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = footerNewsletterForm.querySelector('input[type="email"]').value;
      
      // Save to Firestore
      db.collection('newsletter_subscribers').add({
        email: email,
        subscribed_at: new Date(),
        source: 'footer'
      })
      .then(() => {
        alert('Thank you for subscribing to our newsletter!');
        footerNewsletterForm.reset();
      })
      .catch(error => {
        console.error('Error adding subscriber: ', error);
        alert('There was an error. Please try again later.');
      });
    });
  }

  // Contact form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = {
        name: contactForm.querySelector('#name').value,
        email: contactForm.querySelector('#email').value,
        phone: contactForm.querySelector('#phone') ? contactForm.querySelector('#phone').value : '',
        subject: contactForm.querySelector('#subject').value,
        message: contactForm.querySelector('#message').value,
        submitted_at: new Date()
      };
      
      // Save to Firestore
      db.collection('contact_messages').add(formData)
      .then(() => {
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
      })
      .catch(error => {
        console.error('Error sending message: ', error);
        alert('There was an error. Please try again later.');
      });
    });
  }

  // Visit form
  const visitForm = document.getElementById('visit-form');
  if (visitForm) {
    visitForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = {
        name: visitForm.querySelector('#name').value,
        email: visitForm.querySelector('#email').value,
        service: visitForm.querySelector('#service').value,
        date: visitForm.querySelector('#date').value,
        guests: visitForm.querySelector('#guests').value,
        prayer: visitForm.querySelector('#prayer') ? visitForm.querySelector('#prayer').value : '',
        submitted_at: new Date()
      };
      
      // Save to Firestore
      db.collection('visit_requests').add(formData)
      .then(() => {
        alert('Thank you for letting us know about your visit! We look forward to meeting you.');
        visitForm.reset();
      })
      .catch(error => {
        console.error('Error submitting RSVP: ', error);
        alert('There was an error. Please try again later.');
      });
    });
  }
});