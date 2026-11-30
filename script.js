// // ================= CUSTOMISE YOUR WEBSITE HERE =================
// // Birthday is tomorrow relative to the original setup: 1 December 2026.
// // Change this date if you are using the website on another birthday.
// const CONFIG = {
//   birthdayDate: "2026-12-01T00:00:00",
//   friendName: "Priyanshi"
// };
// // ================================================================

// const screens = [...document.querySelectorAll(".screen")];
// const dots = [...document.querySelectorAll(".dot")];
// const toast = document.getElementById("toast");
// let currentScreen = "welcome";
// let toastTimer;

// function showScreen(id) {
//   screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
//   dots.forEach(dot => dot.classList.toggle("active", dot.dataset.screen === id));
//   currentScreen = id;
//   window.scrollTo({ top: 0, behavior: "smooth" });
//   if (id === "finale") showerConfetti(90);
// }

// function showToast(message) {
//   toast.textContent = message;
//   toast.classList.add("show");
//   clearTimeout(toastTimer);
//   toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
// }

// document.getElementById("enterBtn").addEventListener("click", () => {
//   showScreen("birthday");
//   showToast(`Welcome to your universe, ${CONFIG.friendName} ♡`);
// });

// document.querySelectorAll("[data-next]").forEach(button => {
//   button.addEventListener("click", () => showScreen(button.dataset.next));
// });
// dots.forEach(dot => dot.addEventListener("click", () => showScreen(dot.dataset.screen)));

// let candlesOut = 0;
// document.querySelectorAll(".candle").forEach(candle => {
//   candle.addEventListener("click", () => {
//     if (candle.classList.contains("out")) return;
//     candle.classList.add("out");
//     candlesOut++;
//     if (candlesOut === 3) {
//       document.getElementById("candleHint").textContent = "All wishes sent into the universe! ✨";
//       document.getElementById("wishMessage").classList.remove("hidden");
//       showerConfetti(35);
//     } else {
//       document.getElementById("candleHint").textContent = `${3 - candlesOut} little flame${3 - candlesOut === 1 ? "" : "s"} left...`;
//     }
//   });
// });

// document.querySelectorAll(".flower-card").forEach(flower => {
//   flower.addEventListener("click", () => {
//     document.getElementById("flowerMessage").textContent = flower.dataset.message;
//     flower.animate([{transform:"scale(1)"},{transform:"scale(1.08) rotate(-3deg)"},{transform:"scale(1)"}], {duration:350});
//   });
// });

// document.getElementById("openLetter").addEventListener("click", event => {
//   const envelope = event.currentTarget;
//   envelope.classList.toggle("open");
//   document.getElementById("letterContent").classList.toggle("hidden");
//   showToast(envelope.classList.contains("open") ? "A little love, just for you 💌" : "Your letter is safely tucked away ♡");
// });

// function showerConfetti(amount = 60) {
//   const layer = document.getElementById("confettiLayer");
//   const colors = ["#e8a9c9", "#c9b9e8", "#f6d5a8", "#b7c9e8", "#fff"];
//   for (let i = 0; i < amount; i++) {
//     const piece = document.createElement("i");
//     piece.className = "confetti";
//     piece.style.left = `${Math.random() * 100}%`;
//     piece.style.background = colors[Math.floor(Math.random() * colors.length)];
//     piece.style.animationDelay = `${Math.random() * 1.2}s`;
//     piece.style.animationDuration = `${2.4 + Math.random() * 2}s`;
//     piece.style.transform = `rotate(${Math.random() * 180}deg)`;
//     layer.appendChild(piece);
//     setTimeout(() => piece.remove(), 5200);
//   }
// }

// document.getElementById("confettiBtn").addEventListener("click", () => {
//   showerConfetti(130);
//   showToast("The universe is celebrating YOU! ✨");
// });
// document.getElementById("restartBtn").addEventListener("click", () => {
//   candlesOut = 0;
//   document.querySelectorAll(".candle").forEach(candle => candle.classList.remove("out"));
//   document.getElementById("candleHint").textContent = "Tap each little flame to make your wish ✨";
//   document.getElementById("wishMessage").classList.add("hidden");
//   document.getElementById("flowerMessage").textContent = "Your little note will appear here ♡";
//   document.getElementById("openLetter").classList.remove("open");
//   document.getElementById("letterContent").classList.add("hidden");
//   showScreen("welcome");
// });

// // Music only starts after the visitor explicitly taps the music button.
// const music = document.getElementById("bgMusic");
// const musicToggle = document.getElementById("musicToggle");
// let musicOn = false;
// musicToggle.addEventListener("click", async () => {
//   if (!musicOn) {
//     try {
//       await music.play();
//       musicOn = true;
//       musicToggle.textContent = "♫";
//       showToast("A little soundtrack for your universe ♫");
//     } catch {
//       showToast("Add a music.mp3 file to enable music.");
//     }
//   } else {
//     music.pause();
//     musicOn = false;
//     musicToggle.textContent = "♫";
//     showToast("Music paused ♡");
//   }
// });

// // Keep the page name in sync if you later change the CONFIG name.
// document.title = `A Little Universe for ${CONFIG.friendName} ✨`;


// // ---------- scrapbook page turns ----------
// document.querySelectorAll(".scrap-page").forEach(page => {
//   const front = page.dataset.front;
//   const back = page.dataset.back;
//   page.addEventListener("click", () => {
//     const isBack = page.classList.toggle("show-back");
//     page.classList.toggle("flipped", isBack);
//     page.querySelector("strong").textContent = isBack ? back : front;
//     page.querySelector("small").textContent = isBack ? "tap to turn back" : "tap to turn page";
//     page.animate([{ transform: isBack ? "rotateY(0deg)" : "rotateY(180deg)" },
//                   { transform: isBack ? "rotateY(180deg)" : "rotateY(0deg)" }], { duration: 420 });
//   });
// });

// // ---------- local photo preview for scrapbook ----------
// const scrapPhoto = document.getElementById("scrapPhoto");
// const uploadedPhoto = document.getElementById("uploadedPhoto");
// const uploadedPhotoWrap = document.getElementById("uploadedPhotoWrap");
// let uploadedPhotoUrl = null;
// scrapPhoto.addEventListener("change", () => {
//   const file = scrapPhoto.files && scrapPhoto.files[0];
//   if (!file) return;
//   if (uploadedPhotoUrl) URL.revokeObjectURL(uploadedPhotoUrl);
//   uploadedPhotoUrl = URL.createObjectURL(file);
//   uploadedPhoto.src = uploadedPhotoUrl;
//   uploadedPhotoWrap.classList.remove("hidden");
//   showToast("Your scrapbook photo is ready to preview ♡");
// });
// document.getElementById("removePhoto").addEventListener("click", () => {
//   uploadedPhotoWrap.classList.add("hidden");
//   uploadedPhoto.removeAttribute("src");
//   scrapPhoto.value = "";
//   if (uploadedPhotoUrl) URL.revokeObjectURL(uploadedPhotoUrl);
//   uploadedPhotoUrl = null;
// });

// // ---------- custom voice-note player ----------

// // ---------- CUSTOM VOICE-NOTE PLAYER ----------

// const voiceAudio = document.getElementById("voiceAudio");
// const voicePlay = document.getElementById("voicePlay");
// const voiceProgress = document.getElementById("voiceProgress");
// const voiceTime = document.getElementById("voiceTime");

// function formatTime(seconds) {
//   if (!Number.isFinite(seconds)) return "00:00";

//   const mins = Math.floor(seconds / 60);
//   const secs = Math.floor(seconds % 60);

//   return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
// }

// // Play and pause
// voicePlay.addEventListener("click", async () => {
//   if (voiceAudio.paused) {
//     try {
//       await voiceAudio.play();
//     } catch (error) {
//       console.error("Voice playback error:", error);
//       showToast("Couldn't play the voice note 🎙️");
//     }
//   } else {
//     voiceAudio.pause();
//   }
// });

// // Button icon
// voiceAudio.addEventListener("play", () => {
//   voicePlay.textContent = "Ⅱ";
// });

// voiceAudio.addEventListener("pause", () => {
//   voicePlay.textContent = "▶";
// });

// // Progress and current time
// voiceAudio.addEventListener("timeupdate", () => {
//   if (!voiceAudio.duration) return;

//   const progress =
//     (voiceAudio.currentTime / voiceAudio.duration) * 100;

//   voiceProgress.style.width = `${progress}%`;
//   voiceTime.textContent = formatTime(voiceAudio.currentTime);
// });

// // Show total duration initially
// voiceAudio.addEventListener("loadedmetadata", () => {
//   voiceTime.textContent = formatTime(voiceAudio.duration);
// });

// // Reset after audio finishes
// voiceAudio.addEventListener("ended", () => {
//   voicePlay.textContent = "▶";
//   voiceProgress.style.width = "0%";
//   voiceTime.textContent = "00:00";
// });




// ================================================================
// HAPPY PRI-DAY — COMPLETE WEBSITE JAVASCRIPT
// ================================================================

// ================= CUSTOMISE YOUR WEBSITE HERE =================

const CONFIG = {
  birthdayDate: "2026-12-01T00:00:00",
  friendName: "Priyanshi"
};

// ================================================================
// 1. SCREEN NAVIGATION
// ================================================================

const screens = [...document.querySelectorAll(".screen")];
const dots = [...document.querySelectorAll(".dot")];

const toast = document.getElementById("toast");
let currentScreen = "welcome";
let toastTimer;

function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.toggle("active", screen.id === id);
  });

  dots.forEach(dot => {
    dot.classList.toggle("active", dot.dataset.screen === id);
  });

  currentScreen = id;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (id === "finale") {
    showerConfetti(90);
  }
}

// ================================================================
// 2. TOAST MESSAGE
// ================================================================

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

// ================================================================
// 3. WELCOME BUTTON
// ================================================================

const enterBtn = document.getElementById("enterBtn");

if (enterBtn) {
  enterBtn.addEventListener("click", () => {
    showScreen("birthday");

    showToast(
      `Welcome to your universe, ${CONFIG.friendName} ♡`
    );
  });
}

// ================================================================
// 4. NEXT SCREEN BUTTONS
// ================================================================

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.next);
  });
});

// ================================================================
// 5. NAVIGATION DOTS
// ================================================================

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    showScreen(dot.dataset.screen);
  });
});

// ================================================================
// 6. BIRTHDAY CAKE CANDLES
// ================================================================

let candlesOut = 0;

document.querySelectorAll(".candle").forEach(candle => {

  candle.addEventListener("click", () => {

    if (candle.classList.contains("out")) return;

    candle.classList.add("out");
    candlesOut++;

    const candleHint = document.getElementById("candleHint");
    const wishMessage = document.getElementById("wishMessage");

    if (candlesOut === 3) {

      if (candleHint) {
        candleHint.textContent =
          "All wishes sent into the universe! ✨";
      }

      if (wishMessage) {
        wishMessage.classList.remove("hidden");
      }

      showerConfetti(35);

    } else {

      if (candleHint) {
        candleHint.textContent =
          `${3 - candlesOut} little flame${3 - candlesOut === 1 ? "" : "s"} left...`;
      }

    }

  });

});

// ================================================================
// 7. FLOWER CARDS
// ================================================================

document.querySelectorAll(".flower-card").forEach(flower => {

  flower.addEventListener("click", () => {

    const flowerMessage =
      document.getElementById("flowerMessage");

    if (flowerMessage) {
      flowerMessage.textContent = flower.dataset.message;
    }

    flower.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.08) rotate(-3deg)" },
        { transform: "scale(1)" }
      ],
      { duration: 350 }
    );

  });

});

// ================================================================
// 8. BIRTHDAY LETTER
// ================================================================

const openLetter = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

if (openLetter && letterContent) {

  openLetter.addEventListener("click", () => {

    const isOpen = openLetter.classList.toggle("open");

    letterContent.classList.toggle("hidden", !isOpen);

    showToast(
      isOpen
        ? "A little love, just for you 💌"
        : "Your letter is safely tucked away ♡"
    );

  });

}

// ================================================================
// 9. CONFETTI ANIMATION
// ================================================================

function showerConfetti(amount = 60) {

  const layer = document.getElementById("confettiLayer");

  if (!layer) return;

  const colors = [
    "#e8a9c9",
    "#c9b9e8",
    "#f6d5a8",
    "#b7c9e8",
    "#fff"
  ];

  for (let i = 0; i < amount; i++) {

    const piece = document.createElement("i");

    piece.className = "confetti";

    piece.style.left = `${Math.random() * 100}%`;

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDelay =
      `${Math.random() * 1.2}s`;

    piece.style.animationDuration =
      `${2.4 + Math.random() * 2}s`;

    piece.style.transform =
      `rotate(${Math.random() * 180}deg)`;

    layer.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 5200);

  }

}

// Confetti button

const confettiBtn = document.getElementById("confettiBtn");

if (confettiBtn) {

  confettiBtn.addEventListener("click", () => {

    showerConfetti(130);

    showToast("The universe is celebrating YOU! ✨");

  });

}

// ================================================================
// 10. RESTART WEBSITE
// ================================================================

const restartBtn = document.getElementById("restartBtn");

if (restartBtn) {

  restartBtn.addEventListener("click", () => {

    candlesOut = 0;

    document.querySelectorAll(".candle").forEach(candle => {
      candle.classList.remove("out");
    });

    const candleHint =
      document.getElementById("candleHint");

    const wishMessage =
      document.getElementById("wishMessage");

    const flowerMessage =
      document.getElementById("flowerMessage");

    if (candleHint) {
      candleHint.textContent =
        "Tap each little flame to make your wish ✨";
    }

    if (wishMessage) {
      wishMessage.classList.add("hidden");
    }

    if (flowerMessage) {
      flowerMessage.textContent =
        "Your little note will appear here ♡";
    }

    if (openLetter) {
      openLetter.classList.remove("open");
    }

    if (letterContent) {
      letterContent.classList.add("hidden");
    }

    // Stop the voice note when restarting

    if (voiceAudio) {
      voiceAudio.pause();
      voiceAudio.currentTime = 0;
    }

    showScreen("welcome");

  });

}

// ================================================================
// 11. PAGE TITLE
// ================================================================

document.title =
  `A Little Universe for ${CONFIG.friendName} ✨`;

// ================================================================
// 12. SCRAPBOOK PAGE TURNS
// ================================================================

document.querySelectorAll(".scrap-page").forEach(page => {

  const front = page.dataset.front;
  const back = page.dataset.back;

  page.addEventListener("click", () => {

    const isBack =
      page.classList.toggle("show-back");

    page.classList.toggle("flipped", isBack);

    const strong = page.querySelector("strong");
    const small = page.querySelector("small");

    if (strong) {
      strong.textContent = isBack ? back : front;
    }

    if (small) {
      small.textContent = isBack
        ? "tap to turn back"
        : "tap to turn page";
    }

    page.animate(
      [
        {
          transform: isBack
            ? "rotateY(0deg)"
            : "rotateY(180deg)"
        },
        {
          transform: isBack
            ? "rotateY(180deg)"
            : "rotateY(0deg)"
        }
      ],
      { duration: 420 }
    );

  });

});

// ================================================================
// 13. SCRAPBOOK PHOTO UPLOAD
// ================================================================

const scrapPhoto =
  document.getElementById("scrapPhoto");

const uploadedPhoto =
  document.getElementById("uploadedPhoto");

const uploadedPhotoWrap =
  document.getElementById("uploadedPhotoWrap");

const removePhoto =
  document.getElementById("removePhoto");

let uploadedPhotoUrl = null;

// Preview uploaded photo

if (scrapPhoto && uploadedPhoto && uploadedPhotoWrap) {

  scrapPhoto.addEventListener("change", () => {

    const file =
      scrapPhoto.files && scrapPhoto.files[0];

    if (!file) return;

    if (uploadedPhotoUrl) {
      URL.revokeObjectURL(uploadedPhotoUrl);
    }

    uploadedPhotoUrl = URL.createObjectURL(file);

    uploadedPhoto.src = uploadedPhotoUrl;

    uploadedPhotoWrap.classList.remove("hidden");

    showToast("Your scrapbook photo is ready to preview ♡");

  });

}

// Remove uploaded photo

if (removePhoto) {

  removePhoto.addEventListener("click", () => {

    if (uploadedPhotoWrap) {
      uploadedPhotoWrap.classList.add("hidden");
    }

    if (uploadedPhoto) {
      uploadedPhoto.removeAttribute("src");
    }

    if (scrapPhoto) {
      scrapPhoto.value = "";
    }

    if (uploadedPhotoUrl) {
      URL.revokeObjectURL(uploadedPhotoUrl);
      uploadedPhotoUrl = null;
    }

  });

}

// ================================================================
// 14. CUSTOM VOICE-NOTE PLAYER
// Only one MP3 file is used.
// ================================================================

const voiceAudio =
  document.getElementById("voiceAudio");

const voicePlay =
  document.getElementById("voicePlay");

const voiceProgress =
  document.getElementById("voiceProgress");

const voiceTime =
  document.getElementById("voiceTime");

// Format audio time

function formatTime(seconds) {

  if (!Number.isFinite(seconds)) {
    return "00:00";
  }

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return (
    String(mins).padStart(2, "0") +
    ":" +
    String(secs).padStart(2, "0")
  );

}

// Play / Pause button

if (voiceAudio && voicePlay) {

  voicePlay.addEventListener("click", async () => {

    if (voiceAudio.paused) {

      try {

        await voiceAudio.play();

      } catch (error) {

        console.error("Voice note playback error:", error);

        showToast("Couldn't play the voice note. Check the MP3 file 🎙️");

      }

    } else {

      voiceAudio.pause();

    }

  });

  // Change button when playing

  voiceAudio.addEventListener("play", () => {

    voicePlay.textContent = "Ⅱ";

  });

  // Change button when paused

  voiceAudio.addEventListener("pause", () => {

    voicePlay.textContent = "▶";

  });

  // Update progress bar and timer

  voiceAudio.addEventListener("timeupdate", () => {

    if (!voiceAudio.duration) return;

    const progress =
      (voiceAudio.currentTime / voiceAudio.duration) * 100;

    if (voiceProgress) {
      voiceProgress.style.width = `${progress}%`;
    }

    if (voiceTime) {
      voiceTime.textContent =
        formatTime(voiceAudio.currentTime);
    }

  });

  // Display audio duration

  voiceAudio.addEventListener("loadedmetadata", () => {

    if (voiceTime) {
      voiceTime.textContent =
        formatTime(voiceAudio.duration);
    }

  });

  // Reset player when audio finishes

  voiceAudio.addEventListener("ended", () => {

    voicePlay.textContent = "▶";

    if (voiceProgress) {
      voiceProgress.style.width = "0%";
    }

    if (voiceTime) {
      voiceTime.textContent = "00:00";
    }

  });

  // Handle missing or unsupported audio

  voiceAudio.addEventListener("error", () => {

    console.error(
      "Audio file could not be loaded:",
      voiceAudio.currentSrc,
      voiceAudio.error
    );

    showToast("Audio file not found or unsupported 🎵");

  });

}

// ================================================================
// END OF HAPPY PRI-DAY JAVASCRIPT
// ================================================================
