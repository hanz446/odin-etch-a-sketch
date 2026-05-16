
class EtchSketch {
    constructor () {
        this.pixelContainer = document.querySelector(".pixel-container");
        this.sizeSelectorContainer = document.querySelector(".size-selector-container");
        this.colorSelector = document.querySelector("#color-selector");
        this.resetBtn = document.querySelector("#reset-button");
        this.pixels = null;

        this.sketchColor = "black";
        this.defaultPixelColor = "var(--paper)";
        this.colors = ["black", "red", "blue", "green", "yellow", "magenta", "cyan", "brown", "white"];

        this.setUI();

        this.pixelContainer.addEventListener("mouseover", (event) => this.handleSketch(event));
        this.sizeSelectorContainer.addEventListener("click", () => this.setUI());
        this.colorSelector.addEventListener("change", (event) => this.handleColorSelector(event));
        this.resetBtn.addEventListener("click", () => this.reset());
    }

    checkSize() {
        return document.querySelector("input[name='size-selector']:checked")?.value;
    }

    setUI() {
        if (this.pixels) {
            this.pixels.forEach((pixel) => pixel.parentElement.removeChild(pixel))
        }
        this.pixelPerSide = this.checkSize();
        this.createPixels();
        this.pixels = document.querySelectorAll(".pixel");
    }

    handleSketch(event) {
        const pixel = event.target;
        const currOpacity = Number(window.getComputedStyle(pixel).getPropertyValue("opacity"));

        if (this.sketchColor === "random") {
            pixel.style.backgroundColor = this.colors[Math.floor(Math.random() * 9)];
            this.increaseOpacity(pixel, currOpacity);
        } else if (this.sketchColor === "var(--paper)") {
            this.decreaseOpacity(pixel, currOpacity);
        } else {
            pixel.style.backgroundColor = this.sketchColor;
            this.increaseOpacity(pixel, currOpacity);
        }
    }

    increaseOpacity(element, currOpacity) {
        if (currOpacity < 1) {
            element.style.opacity = `${currOpacity + 0.1}`;
        }
    }

    decreaseOpacity(element, currOpacity) {
        if (currOpacity > 0.1) {
            element.style.opacity = `${currOpacity - 0.1}`;
        } else {
            element.style.backgroundColor = this.sketchColor;
        }
    }

    handleColorSelector(event) {
        const color = event.target.value;

        if (color === "erase") {
            this.sketchColor = "var(--paper)";
        } else {
            this.sketchColor = event.target.value;
        }

        if (color === "random") {
            this.colorSelector.style.background = "conic-gradient(red, yellow, lime, aqua, blue, magenta, red)";
        } else {
            this.colorSelector.style.background = "none";
            this.colorSelector.style.backgroundColor = this.sketchColor;
        }

        if (color === "yellow" || color === "white" || color === "erase") {
            this.colorSelector.style.color = "var(--text-muted)";
        } else {
            this.colorSelector.style.color = "white";
        }
    }

    createPixels() {
        for (let y = 0; y < this.pixelPerSide; y++) {
            for (let x = 0; x < this.pixelPerSide; x++) {
                const pixel = document.createElement("div")
                pixel.id = `${x}-${y}`;
                pixel.className = "pixel";
                pixel.style.width = `${25.6 / this.pixelPerSide}rem`;
                pixel.style.aspectRatio = "1";
                pixel.style.backgroundColor = `${this.defaultPixelColor}`;
                pixel.style.border = "1px solid var(--border-muted)";
                pixel.style.opacity = 0.1;
                this.pixelContainer.appendChild(pixel);
            }
        }
    }

    reset() {
        this.pixels.forEach((pixel) => {
            pixel.style.backgroundColor = this.defaultPixelColor;
            pixel.style.opacity = 0.1;
        });
    }
}

new EtchSketch();
