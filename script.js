const modeToggle = document.getElementById("modeToggle");
const body = document.body;

//save colour mode using local storage (default to light if none saved)
let mode = localStorage.getItem("mode") || "light";

//apply the saved mode on page
applyMode(mode);
switchMode();

backToTop();

scrollDown();

// Add event listener for toggle
function switchMode() {
  modeToggle.addEventListener("click", () => {
    if (mode === "light") {
      mode = "dark";
    } else if (mode === "dark") {
      mode = "contrast";
    } else {
      mode = "light";
    }

    // Save new mode
    localStorage.setItem("mode", mode);
    // Apply new mode
    applyMode(mode);
  });
}

//function to apply a colour mode
function applyMode(mode) {
  body.classList.remove("dark-mode", "high-contrast");
  //dark mode
  if (mode === "dark") {
    body.classList.add("dark-mode");
    modeToggle.innerHTML = '<i class="bi bi-moon fa-2x" style="color:#d99c9c;"></i>';
  } 
  //high contrast mode
  else if (mode === "contrast") {
    body.classList.add("high-contrast");
    modeToggle.innerHTML = '<i class="bi bi-brightness-alt-high fa-2x" style="color:#FFD700;"></i>';
  } 
  //light mode
  else {
    modeToggle.innerHTML = '<i class="bi bi-brightness-high fa-2x"></i>';
  }
}

//script for back to top button
function backToTop() {
  const backToTop = document.getElementById("backToTop");

  //Show back to top button when user scrolls down 200px
  window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  });

  //scroll to top smoothly
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

//script for scroll down button
function scrollDown() {
  const scrollDown = document.getElementById("scrolldown");
  if (!scrollDown) return;

  //scroll down 
  scrollDown.addEventListener("click", () => {
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  });
}


//JSON validator 
(function () {
  const logs = { pass: 0, fail: 0 };

  window.describe = (name, fn) => {
    console.group(name);
    try { fn(); } finally { console.groupEnd(); }
  };

  window.test = (name, fn) => {
    try { fn(); logs.pass++; console.log("condition: pass!,", name); }
    catch (e) { logs.fail++; console.error("condition: fail!,", name, "\n", e); }
  };

  window.expect = (actual) => ({
    toBe: (exp) => { if (actual !== exp) throw new Error(`Expected ${actual} to be ${exp}`); },
    toBeTruthy: () => { if (!actual) throw new Error(`Expected value to be truthy`); },
    toBeFalsy:  () => { if (actual)  throw new Error(`Expected value to be falsy`); },
    toBeInstanceOf: (Ctor) => {
      if (!(actual instanceof Ctor)) throw new Error(`Expected value to be instance of ${Ctor?.name||Ctor}`);
    }
  });

  window.__printSummary = () =>
    console.info(`\nSummary: ${logs.pass} passed, ${logs.fail} failed`);
})();

function checkJSON() {
  //using Lit up!
  /**
   * @param {string} text
   * @returns {boolean}
   */
  function isValidJSON(text) {
    if (typeof text !== 'string') return false;
    try { JSON.parse(text); return true; }
    catch (e) { return false; }
  }

  window.isValidJSON = isValidJSON;

  describe('isValidJSON', () => {
    test("function correctly imported", () => {
      expect(isValidJSON).toBeInstanceOf(Function);
    });
    test("returns false for invalid JSON string", () => {
      expect(isValidJSON("abc")).toBeFalsy();
    });
    test("returns true for valid JSON string", () => {
      expect(isValidJSON('{"abc":"abc"}')).toBeTruthy();
    });
    test("returns false when no string was passed in", () => {
      expect(isValidJSON()).toBeFalsy();
    });
  });
}

//run tests on load
checkJSON();
__printSummary();
