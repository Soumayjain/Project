const quote = "Whitespace-only changes.";
let image = document.querySelector("#image");
image.src = "https://www.shutterstock.com/mr/search/beautiful-nature-photos";
  function generateQuote() {
  slider.style.backgroundImage = `url(${image.src})`;   
  }
  // next bottom click event listener
  function nextimage() {
    currIdx++;
    if (currIdx >= images.length) {
      currIdx = 0;
    }   
    image.src = images[currIdx];
    generateQuote();
    }
    // pervious bottom click event listener
    function previousimage() {
      currIdx--;    
        if (currIdx < 0) {
            currIdx = images.length - 1;
        }
        image.src = images[currIdx];
        generateQuote();
    }
    console.log("image slider js file loaded");
