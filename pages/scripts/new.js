const word = document.querySelector("#test");
const audioTrack = new Audio("./audios/delirious.mp3");

audioTrack.play()

function shiftWord(target, mode = "partial", enableShift = true) {
  target.classList.remove("glitch");
  void target.offsetWidth; 
  
  let array = Array.from(target.textContent);

  if (enableShift) {
    let prefix = ["%", "&", "#", "$", "@", "!", "?", "*"];
    if (mode === "full") {
      array = array.map(() => [...prefix, ...array][Math.floor(Math.random() * (prefix.length + array.length))]);
    } else {
      let count = Math.min(array.length, Math.floor(Math.random() * 4) + 1);
      for (let i = 0; i < count; i++) {
        array[Math.floor(Math.random() * array.length)] = prefix[Math.floor(Math.random() * prefix.length)];
      }
    }
  }

  target.classList.add("glitch");
  typeWrite(target, array, 20);
}

function typeWrite(target, textArray, delay, onComplete) {
  let index = 0;
  target.textContent = "";
  let accumulatedText = "";
  
  const interval = setInterval(() => {
    if (index < textArray.length) {
      const char = textArray[index++];
      target.textContent += char;
      accumulatedText += char;
      target.setAttribute("data-text", accumulatedText);
    } else {
      clearInterval(interval);
      if (onComplete) onComplete();
    }
  }, delay);
}

function makeStory(target, textArray, delayBetweenSentences) {
  let index = 0;
  
  // Dynamic background colors tracking the intensity of the story
  const storyColors = [
    "rgb(20, 20, 20)", "rgb(25, 10, 10)", "rgb(30, 15, 15)", 
    "rgb(40, 20, 20)", "rgb(50, 25, 25)", "rgb(60, 30, 30)", 
    "rgb(80, 20, 20)", "rgb(100, 15, 15)", "rgb(120, 10, 10)", 
    "rgb(140, 5, 5)", "rgb(160, 0, 0)", "rgb(180, 0, 0)", 
    "rgb(200, 0, 0)", "rgb(220, 0, 0)", "rgb(255, 0, 0)"
  ];

  function playNext() {
    if (index < textArray.length) {
      document.body.style.setProperty('--bg-color', storyColors[index % storyColors.length]);
      
      typeWrite(target, Array.from(textArray[index]), 60, () => {
        setTimeout(playNext, delayBetweenSentences);
      });
      index++;
    }
  }
  playNext();
}

function glitch(target, mode = "partial", enableShift = true) {
  shiftWord(target, mode, enableShift);
  setInterval(() => {
    //shiftWord(target, mode, enableShift);
  }, 4000);
}

const story = [
  "SYSTEM INITIALIZED...", 
  "CONNECTION ESTABLISHED...",
  "SEARCHING LOCAL DIRECTORY...", 
  "ACCESSING SECURE DATA...", 
  "ENCRYPTION BREACHED.",
  "WHO IS WATCHING?", 
  "IS THAT YOU...",
  "THE SIGNAL IS DEGRADING...",
  "THEY ARE COMING.", 
  "CAN YOU HEAR THEM?",
  "NO ESCAPE.", 
  "THE WALLS ARE CLOSING IN.",
  "IT IS TOO LATE.",
  "DO NOT LOOK BACK.",
  "RUN."
];

makeStory(word, story, 2000);
glitch(word, "partial", true);