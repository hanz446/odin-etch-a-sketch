
class EtchSketch {
    constructor () {
        this.pixelContainer = document.querySelector(".pixel-container");
        this.sizeSelectorContainer = document.querySelector(".size-selector-container")
        this.resetBtn = document.querySelector("#reset-button");
        this.pixels = null;

        this.setUI();

        this.pixelContainer.addEventListener("mouseover", (event) => event.target.classList.add("active"));
        this.sizeSelectorContainer.addEventListener("click", () => this.setUI())
        this.resetBtn.addEventListener("click", () => this.reset());
    }

    checkSize() {
        const selectedSize = document.querySelector("input[name='size-selector']:checked")?.value;
        return selectedSize;
    }

    setUI() {
        if (this.pixels) {
            this.pixels.forEach((pixel) => pixel.parentElement.removeChild(pixel))
        }
        this.pixelPerSide = this.checkSize();
        this.createPixels();
        this.pixels = document.querySelectorAll(".pixel");
    }

    createPixels() {
        for (let y = 0; y < this.pixelPerSide; y++) {
            for (let x = 0; x < this.pixelPerSide; x++) {
                const pixel = document.createElement("div")
                pixel.id = `${x}-${y}`;
                pixel.className = "pixel";
                pixel.style.width = `${32 / this.pixelPerSide}rem`;
                pixel.style.aspectRatio = "1";
                pixel.style.border = "1px solid black";
                this.pixelContainer.appendChild(pixel);
            }
        }
    }

    reset() {
        this.pixels.forEach((pixel) => pixel.classList.remove("active"));
    }
}

new EtchSketch();
