
export function _waitForClick() {
  // document.addEventListener('DOMContentLoaded', function() {
    return new Promise((resolve) => {

      // const buttons = document.querySelectorAll('button');
      const BUTTONS_NAMES = ["statusBtn", "buyBtn"]
      const buttons = BUTTONS_NAMES.map((btnName) => document.getElementById(btnName));

      const handlers = Array.from(buttons).map((btn) => (() => cleanup(btn)));
          
      function cleanup(btn) {
        buttons.forEach((b, i) => b.removeEventListener("click", handlers[i]));
        const buttonName = btn.name || btn.id || btn.textContent || 'Unnamed Button';
        resolve(buttonName);
      }

      buttons.forEach((btn, i) => btn.addEventListener("click", handlers[i]));
    });
  // })
}

