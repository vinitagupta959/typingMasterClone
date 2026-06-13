const screen = document.getElementById("screen");
const keys = document.querySelectorAll(".key");

let capsOn = false;

// keep cursor visible
function keepCursorVisible() {
  screen.scrollTop = screen.scrollHeight;
}

// KEYBOARD INPUT
document.addEventListener("keydown", (e) => {
  const key = e.code;

  // CAPS TOGGLE
  if (key === "CapsLock") {
    capsOn = !capsOn;
    const capsKey = document.querySelector('[data-key="CapsLock"]');
    capsKey.classList.toggle("active", capsOn);
    return;
  }

  let output = e.key;

  // apply caps
  if (capsOn && output.length === 1 && /[a-z]/i.test(output)) {
    output = output.toUpperCase();
  }

  if (output.length === 1 || output === " ") {
    screen.textContent += output;
    keepCursorVisible();
  }

  if (e.key === "Backspace") {
    screen.textContent = screen.textContent.slice(0, -1);
    keepCursorVisible();
  }

  // highlight
  keys.forEach(k => {
    if (k.dataset.key === key) k.classList.add("active");
  });
});

// KEY RELEASE
document.addEventListener("keyup", (e) => {
  if (e.code !== "CapsLock") {
    keys.forEach(k => {
      if (k.dataset.key === e.code) k.classList.remove("active");
    });
  }
});

// MOUSE CLICK INPUT
keys.forEach(k => {
  k.addEventListener("click", () => {
    const code = k.dataset.key;
    let char = "";

    if (code === "CapsLock") {
      capsOn = !capsOn;
      k.classList.toggle("active", capsOn);
      return;
    }

    if (code.startsWith("Key")) {
      char = code.replace("Key", "");
      char = capsOn ? char.toUpperCase() : char.toLowerCase();
    } 
    else if (code.startsWith("Digit")) {
      char = code.replace("Digit", "");
    }
    else if (code === "Space") {
      char = " ";
    }
    else if (code === "Enter") {
      char = "\n";
    }
    else if (code === "Backspace") {
      screen.textContent = screen.textContent.slice(0, -1);
      keepCursorVisible();
      return;
    }

    screen.textContent += char;
    keepCursorVisible();

    // glow
    k.classList.add("active");
    setTimeout(() => k.classList.remove("active"), 120);
  });
});
