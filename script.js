
const pixelContainer = document.querySelector(".pixel-container");
const resetBtn = document.querySelector("#reset-button");

function createPixels() {
    const numOfSidePixels = 16;

    for (let y = 0; y < numOfSidePixels; y++) {
        for (let x = 0; x < numOfSidePixels; x++) {
            const pixel = document.createElement("div")
            pixel.id = `${x}-${y}`;
            pixel.className = "pixel";
            pixel.style.width = "2rem";
            pixel.style.aspectRatio = "1";
            pixelContainer.appendChild(pixel);
        }
    }
}

function reset() {
    pixels.forEach((pixel) => pixel.classList.remove("active"));
}

createPixels();
const pixels = document.querySelectorAll(".pixel")

pixelContainer.addEventListener("mouseover", (event) => {
    event.target.classList.add("active");
})

resetBtn.addEventListener("click", reset)


