
document.addEventListener('DOMContentLoaded', function() {
    
    // Counter Animation
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.floor(current) + (target > 100 ? '' : '+');
                    setTimeout(updateCounter, 20);
                } else {
                    counter.textContent = target + '+';
                }
            };
            updateCounter();
        });
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 1s ease forwards';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .gallery-item, .stat-item').forEach(el => {
        observer.observe(el);
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'linear-gradient(135deg, rgba(44,62,80,0.95), rgba(52,152,219,0.95))';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #2c3e50, #3498db)';
            navbar.style.backdropFilter = 'none';
        }
    });

    // Form submission
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        });
    }

    // Gallery Modal
    window.openModal = function(index) {
        const modal = document.getElementById('imageModal');
        const modalImg = document.getElementById('modalImage');
        const images = [
            'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><rect fill="%23e3f2fd" width="900" height="600"/><text x="450" y="300" font-size="48" text-anchor="middle" fill="%234294f3">🏫 MAIN SCHOOL BUILDING</text><text x="450" y="360" font-size="28" text-anchor="middle" fill="%2366b3ff">Modern Architecture • Spacious Classrooms</text></svg>',
            'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><rect fill="%23f3e5f5" width="900" height="600"/><text x="450" y="300" font-size="48" text-anchor="middle" fill="%237b1fa2">🔬 SCIENCE LABORATORY</text><text x="450" y="360" font-size="28" text-anchor="middle" fill="%239c27b0">Advanced Equipment • Practical Learning</text></svg>',
            'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><rect fill="%23e8f5e8" width="900" height="600"/><text x="450" y="300" font-size="48" text-anchor="middle" fill="%2341b883">📱 SMART CLASSROOM</text><text x="450" y="360" font-size="28" text-anchor="middle" fill="%2368c739">Interactive Learning • Digital Technology</text></svg>',
            'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600"><rect fill="%23fff3e0" width="900" height="600"/><text x="450" y="300" font-size="48" text-anchor="middle" fill="%23f57c00">⚽ SPORTS GROUND</text><text x="450" y="360" font-size="28" text-anchor="middle" fill="%23ef6c00">Full-size Playground • Sports Facilities</text></svg>'
        ];
        modal.style.display = 'block';
        modalImg.src = images[index];
    };

    window.closeModal = function() {
        document.getElementById('imageModal').style.display = 'none';
    };

    // Close modal on outside click
    window.onclick = function(event) {
        const modal = document.getElementById('imageModal');
        if (event.target === modal) {
            closeModal();
        }
    };

    // Active nav link on page load
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        observer.observe(statsSection);
        statsSection.addEventListener('mouseenter', animateCounters);
    }
});
