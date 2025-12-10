document.addEventListener('DOMContentLoaded', function() {
    const bannerImage = document.getElementById('bannerImage');
    if (bannerImage) {
        bannerImage.onerror = function() {
            this.style.display = 'none';
        };
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

