let spoon = document.getElementById("flyingSpoon");

// Function to animate spoon from top-left to bottom-right
function flySpoon() {
    // Start position (top-left)
    spoon.style.top = "0px";
    spoon.style.left = "0px";
    spoon.style.transform = "rotate(0deg)";

    // Small delay before starting animation
    setTimeout(() => {
        spoon.style.top = "80%";
        spoon.style.left = "90%";
        spoon.style.transform = "rotate(720deg)";
    }, 100);

    // Hide after animation
    setTimeout(() => {
        spoon.style.top = "-100px";
        spoon.style.left = "-100px";
        spoon.style.transform = "rotate(0deg)";
    }, 2000);
}

// Run animation on page load or refresh
window.onload = flySpoon;

// Create lightbox container dynamically
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
document.body.appendChild(lightbox);

const img = document.createElement('img');
lightbox.appendChild(img);

document.querySelectorAll('.image-grid img').forEach(image => {
    image.addEventListener('click', () => {
        img.src = image.src; // set full image
        lightbox.style.display = 'flex';
    });
});

// Close lightbox on click
lightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

