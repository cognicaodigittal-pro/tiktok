document.addEventListener('DOMContentLoaded', () => {
    
    // Accordion Logic
    const acc = document.querySelectorAll(".accordion-btn");
    
    acc.forEach(btn => {
        btn.addEventListener("click", function() {
            this.classList.toggle("active");
            const panel = this.nextElementSibling;
            
            // Toggle panel visibility
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
                this.innerHTML = this.innerHTML.replace("-", "+"); // Reset icon (simplified)
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
               // Simple text replacement for icon - in prod use CSS or SVG
            }
        });
    });

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Simple Entrance Animation (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    // Select elements to animate
    const hiddenElements = document.querySelectorAll('section > .container > *'); // Select direct children of containers
    
    // Apply initial styles for animation
    hiddenElements.forEach((el) => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

});
