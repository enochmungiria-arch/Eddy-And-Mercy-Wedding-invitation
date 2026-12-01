// ==========================================
// WEDDING COUNTDOWN
// ==========================================

const weddingDate = new Date("December 12, 2026 9:30:00").getTime();

// Animate numbers whenever they change
function animateNumber(element, newValue) {
    if (!element) return;

    if (element.textContent !== newValue) {
        element.textContent = newValue;

        element.classList.remove("countdown-animate");

        // Restart animation
        void element.offsetWidth;

        element.classList.add("countdown-animate");
    }
}

function updateCountdown() {
    const now = new Date().getTime();
    const timeLeft = weddingDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    // Wedding date has arrived
    if (timeLeft <= 0) {
        animateNumber(daysElement, "00");
        animateNumber(hoursElement, "00");
        animateNumber(minutesElement, "00");
        animateNumber(secondsElement, "00");
        return;
    }

    // Calculate remaining time
    const days = Math.floor(
        timeLeft / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (timeLeft % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (timeLeft % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (timeLeft % (1000 * 60)) / 1000
    );

    // Display animated countdown numbers
    animateNumber(daysElement, String(days).padStart(2, "0"));
    animateNumber(hoursElement, String(hours).padStart(2, "0"));
    animateNumber(minutesElement, String(minutes).padStart(2, "0"));
    animateNumber(secondsElement, String(seconds).padStart(2, "0"));
}

// Start countdown immediately
updateCountdown();

// Update countdown every second
setInterval(updateCountdown, 1000);


// ==========================================
// INVITATION SECTION ANIMATIONS
// ==========================================

const invitationSection = document.querySelector(".invitation-section");

if (invitationSection) {
    const invitationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate-in");
                invitationObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    invitationObserver.observe(invitationSection);
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});