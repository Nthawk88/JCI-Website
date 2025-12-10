document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navigation = document.querySelector('.navigation');

    if (mobileMenuToggle && navigation) {
        mobileMenuToggle.addEventListener('click', function() {
            navigation.classList.toggle('active');
        });

        document.addEventListener('click', function(event) {
            if (!navigation.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                navigation.classList.remove('active');
            }
        });
    }
});

