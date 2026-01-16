const slider = document.getElementById("scrollSlider");

slider.addEventListener("wheel", (event) => {
    event.preventDefault(); 
    slider.scrollLeft += event.deltaY; 
}, { passive: false });

// 
const images = [
    { left: "image/neck.jpg", right: "image/rg1.png", weight: "12grm", price: "$44.66" },
    { left: "image/heart.jpg", right: "image/rg-5.png", weight: "15grm", price: "$55.00" },
    { left: "image/ear.jpg", right: "image/rg4.png", weight: "10grm", price: "$38.50" },
];

let currentIndex = 0;
const leftImg = document.getElementById("leftImg");
const rightImg = document.getElementById("rightImg");
const weight = document.getElementById("weight");
const price = document.getElementById("price");

// Add perspective for 3D effect on right image
rightImg.parentElement.style.perspective = "800px";

function partialFlipBoth(index, direction = "right") {
    const rotateY = direction === "right" ? 60 : -60;

    // Animate both images partially
    gsap.to([rightImg, leftImg], {
        rotationY: rotateY,
        duration: 0.4,
        transformOrigin: direction === "right" ? "left center" : "right center",
        ease: "power1.in",
        onComplete: () => {
            // Update both images when partially turned
            rightImg.src = images[index].right;
            leftImg.src = images[index].left;

            // Update weight and price
            weight.textContent = images[index].weight;
            price.textContent = images[index].price;

            // Reset rotation to slight opposite for smooth return
            gsap.set([rightImg, leftImg], { rotationY: -rotateY });

            // Animate both back to normal
            gsap.to([rightImg, leftImg], {
                rotationY: 0,
                duration: 0.4,
                ease: "power1.out",
            });
        }
    });
}

// Next button
document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    partialFlipBoth(currentIndex, "right");
});

// Previous button
document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    partialFlipBoth(currentIndex, "left");
});