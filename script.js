document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            } else {
                reveal.classList.remove('active');
            }
              // Footer year (single assignment)
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
        });
    };

    

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // Mobile Menu Toggle
    window.toggleMenu = () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('active');
    };

    // One-Click Events
    const actionButtons = document.querySelectorAll('.one-click-action');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Prevent default if it's a link with #
            if (btn.tagName === 'A' && btn.getAttribute('href') === '#') {
                e.preventDefault();
            }

            // Visual feedback
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Calling...';
            btn.style.backgroundColor = '#fff';
            btn.style.color = '#000';

            setTimeout(() => {
                // In a real app, this would trigger a call or form submission
                // For now, we just show a simple message or revert if it's a link to a section
                if (btn.getAttribute('href') && btn.getAttribute('href').startsWith('#')) {
                    // It's a navigation link, let it navigate (already handled by browser default if we didn't preventDefault)
                    // If we prevented default, we should scroll manually or just let it be.
                    // But for "Call Now" buttons that are links to #contact, we want them to scroll.
                    // The preventDefault above only applies if href="#".

                    // If it was a "Book Now" button (which might be href="#"), show alert
                    if (btn.getAttribute('href') === '#') {
                        alert('Thank you! We will call you in 5 minutes.');
                    }
                } else {
                    // It's a button element
                    alert('Thank you! We will call you in 5 minutes.');
                }

                btn.innerHTML = 'Request Sent';
                btn.style.backgroundColor = '#28a745'; // Green for success
                btn.style.color = '#fff';
                btn.style.borderColor = '#28a745';

                // Reset after a few seconds
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    btn.style.borderColor = '';
                }, 3000);

            }, 800);
        });
    });
});
