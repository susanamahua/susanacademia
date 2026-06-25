document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const printBtn = document.getElementById('print-btn');
  const copyBtn = document.getElementById('copy-email-btn');
  const emailTextEl = document.getElementById('email-address');
  const requestForm = document.getElementById('academic-request-form');
  const toast = document.getElementById('toast');

  // 1. Print Poster Functionality
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // 2. Copy Email Functionality
  if (copyBtn && emailTextEl) {
    copyBtn.addEventListener('click', () => {
      const emailText = emailTextEl.textContent.trim();

      navigator.clipboard.writeText(emailText)
        .then(() => {
          // Show toast notification
          toast.classList.add('show');

          // Disable button briefly
          copyBtn.style.color = '#10B981';

          // Reset after 3 seconds
          setTimeout(() => {
            toast.classList.remove('show');
            copyBtn.style.color = '';
          }, 3000);
        })
        .catch(err => {
          console.error('Failed to copy text: ', err);
        });
    });
  }

  // 3. Contact Form Submission -> Mailto Pre-fill
  if (requestForm) {
    requestForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values
      const name = document.getElementById('student-name').value.trim();
      const service = document.getElementById('assignment-type').value;
      const deadline = document.getElementById('deadline').value;
      const details = document.getElementById('project-details').value.trim();

      // Recipient Email (Susan's email)
      const recipient = 'susan.amahua@gmail.com';

      // Email Subject line
      const subject = encodeURIComponent(`Academic Support Inquiry: ${service} - ${name}`);

      // Email Body formatting
      const bodyText = `Hello Susan,

I would like to inquire about your academic assistance services. Here are the details of my request:

- Student Name: ${name}
- Service Required: ${service}
- Urgency/Deadline: ${deadline}

Description & Specific Instructions:
--------------------------------------------------
${details}
--------------------------------------------------

Please let me know if you can assist, along with your availability and a rate quote.

Thank you!
Best regards,
${name}`;

      const body = encodeURIComponent(bodyText);

      // Construct mailto link
      const mailtoUrl = `mailto:${recipient}?subject=${subject}&body=${body}`;

      // Open email client
      window.location.href = mailtoUrl;
    });
  }

  // 4. Smooth scrolling for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 5. Interactive Cards Accent Hover Logs (adds active state feedback)
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const service = card.getAttribute('data-service');
      const selectDropdown = document.getElementById('assignment-type');

      if (selectDropdown) {
        // Find option that contains or matches service name
        let foundIndex = 0;
        for (let i = 0; i < selectDropdown.options.length; i++) {
          const optText = selectDropdown.options[i].text.toLowerCase();
          const cardTitle = card.querySelector('h3').textContent.toLowerCase();

          if (optText.includes(cardTitle) || cardTitle.includes(optText)) {
            foundIndex = i;
            break;
          }
        }

        if (foundIndex > 0) {
          selectDropdown.selectedIndex = foundIndex;

          // Scroll to contact form
          const contactSection = document.getElementById('contact');
          if (contactSection) {
            contactSection.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }

          // Focus name input to assist flow
          setTimeout(() => {
            const nameInput = document.getElementById('student-name');
            if (nameInput) nameInput.focus();
          }, 600);
        }
      }
    });
  });
});
  