
const starsContainer = document.getElementById("stars");

const totalStars = 100;

for (let i = 0; i < totalStars; i++) {

    const star = document.createElement("span");

    star.classList.add("star");

    const x = Math.random() * 100;
    const y = Math.random() * 100;

    const delay = Math.random() * 4;
    const duration = 2 + Math.random() * 4;

    star.style.left = `${x}%`;
    star.style.top = `${y}%`;

    star.style.animationDelay = `${delay}s`;
    star.style.animationDuration = `${duration}s`;

    starsContainer.appendChild(star);
}

// Smooth page transition

const openButton = document.querySelector(".open-button");

if (openButton) {
    openButton.addEventListener("click", function(event) {
        event.preventDefault();

        const destination = this.href;

        document.body.classList.add("page-leaving");

        setTimeout(() => {
            window.location.href = destination;
        }, 700);
    });
}