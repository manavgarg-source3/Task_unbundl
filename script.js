document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Stats Number Animation ---
    const statsSection = document.getElementById('stats-section');
    if (statsSection) {
        const numberElements = statsSection.querySelectorAll('.number');

        const animateValue = (element, start, end, duration) => {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                let currentNumber = Math.floor(progress * (end - start) + start);
                element.innerHTML = currentNumber.toLocaleString();
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    numberElements.forEach(num => {
                        const target = +num.getAttribute('data-target');
                        animateValue(num, 0, target, 2000); 
                    });
                    statsObserver.unobserve(statsSection); 
                }
            });
        }, {
            threshold: 0.5 
        });

        statsObserver.observe(statsSection);
    }


   
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionContent = header.nextElementSibling;
            const isActive = header.classList.contains('active');

            // Close all other accordions
            accordionHeaders.forEach(h => {
                if (h !== header) {
                    h.classList.remove('active');
                    h.nextElementSibling.style.maxHeight = 0;
                }
            });

            // Toggle the clicked accordion
            if (!isActive) {
                header.classList.add('active');
                accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
            } else {
                header.classList.remove('active');
                accordionContent.style.maxHeight = 0;
            }
        });
    });


    // --- 3. Moving Effect for Smiles Section ---
    const smilesSection = document.getElementById('smiles-section');
    if (smilesSection) {
        const transformationItems = smilesSection.querySelectorAll('.transformation-item');

        const smilesObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    transformationItems.forEach((item, index) => {
                        // Apply a staggered delay for the animation
                        setTimeout(() => {
                            item.classList.add('is-visible');
                        }, index * 150); 
                    });
                    smilesObserver.unobserve(smilesSection); 
                }
            });
        }, {
            threshold: 0.2})

        smilesObserver.observe(smilesSection);
    }

    
    // --- 4. Fade-in Effect for Find Us Section ---
    const findUsSection = document.getElementById('find-us-section');
    if (findUsSection) {
        const findUsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    findUsObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1 
        });

        findUsObserver.observe(findUsSection);
    }
    
});