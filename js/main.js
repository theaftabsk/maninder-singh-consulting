/* ==========================================================================
   MANINDER SINGH — Consulting Website Interactivity
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Contact Form: Pre-select Area of Interest from URL query param
  const interestSelect = document.getElementById('interest');
  if (interestSelect) {
    const params = new URLSearchParams(window.location.search);
    const interestParam = params.get('interest');
    if (interestParam) {
      const matchingOption = Array.from(interestSelect.options).find(
        (opt) => opt.value.toLowerCase() === interestParam.toLowerCase()
      );
      if (matchingOption) {
        interestSelect.value = matchingOption.value;
      }
    }
  }

  // 4. Contact Form: Submit & Copy Enquiry Details
  const enquiryForm = document.getElementById('enquiryForm');
  const copyBtn = document.getElementById('copyEnquiryBtn');
  const feedbackEl = document.getElementById('formFeedback');

  function getFormattedEnquiry() {
    const fullName = document.getElementById('fullName')?.value.trim() || 'Not provided';
    const represent = document.getElementById('represent')?.value || 'Not specified';
    const email = document.getElementById('email')?.value.trim() || 'Not provided';
    const mobile = document.getElementById('mobile')?.value.trim() || 'Not provided';
    const interest = document.getElementById('interest')?.value || 'Not specified';
    const message = document.getElementById('message')?.value.trim() || 'Not provided';

    return [
      'Enquiry for Maninder Singh — Consulting Practice',
      '--------------------------------------------------',
      `Full Name: ${fullName}`,
      `Represents: ${represent}`,
      `Email Address: ${email}`,
      `Mobile Number: ${mobile}`,
      `Area of Interest: ${interest}`,
      `Requirement Details:\n${message}`
    ].join('\n');
  }

  function showFeedback(htmlMessage) {
    if (!feedbackEl) return;
    feedbackEl.innerHTML = htmlMessage;
    feedbackEl.classList.add('visible');
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('fullName')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      if (!fullName || !email) {
        showFeedback('<strong>Please complete required fields:</strong> Full Name and Email Address are required.');
        return;
      }
      showFeedback(
        `<strong>Enquiry recorded (Demo Preview).</strong> Thank you, ${fullName}. You can use <em>Copy Enquiry Details</em> to copy this brief and share it via email or LinkedIn.`
      );
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const formatted = getFormattedEnquiry();
      try {
        await navigator.clipboard.writeText(formatted);
        showFeedback('<strong>Copied to clipboard.</strong> Your enquiry details are ready to paste into an email or message.');
      } catch {
        showFeedback('<strong>Ready to copy:</strong> Please select and copy your details manually if clipboard access is restricted.');
      }
    });
  }
});
