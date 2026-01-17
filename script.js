document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter, .counter-percent');
    const speed = 200; // Quanto menor, mais rápido

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace('+', '').replace('%', '');
                const inc = target / speed;
                if (count < target) {

                    let suffix = '';
                    if (counter.classList.contains('counter')) suffix = '+';
                    if (counter.classList.contains('counter-percent')) suffix = '%';

                    counter.innerText = Math.ceil(count + inc) + suffix;
                    setTimeout(updateCount, 20);
                } else {
                    let suffix = '';
                    if (counter.classList.contains('counter')) suffix = '+';
                    if (counter.classList.contains('counter-percent')) suffix = '%';
                    counter.innerText = target + suffix;
                }
            };
            updateCount();
        });
    };

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target); // Para animar apenas uma vez
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) observer.observe(statsSection);


    const acc = document.getElementsByClassName("accordion");

    for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function () {
            this.classList.toggle("active");
            var panel = this.nextElementSibling;

            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});