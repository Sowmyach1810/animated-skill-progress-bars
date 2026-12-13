
const progressBars = document.querySelectorAll(".progress-fill");

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const percentage = bar.getAttribute("data-progress");

            bar.style.width = percentage + "%";

            observer.unobserve(bar);
        }
    });
}, {
    threshold: 0.5
});

progressBars.forEach(bar => {
    observer.observe(bar);
});
