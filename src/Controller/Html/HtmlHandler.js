


// { "button": "statusBtn" }
// { "button": "buyBtn", "goods": "grain", "quantity": "10" }
export function _waitForClick() {
  return new Promise((resolve) => {

    const BUTTONS_NAMES = ["statusBtn", "buyBtn"];
    const buttons = BUTTONS_NAMES.map((btnName) => document.getElementById(btnName));

    const handlers = buttons.map((btn) => (() => cleanup(btn)));

    function cleanup(btn) {
      buttons.forEach((b, i) => b.removeEventListener("click", handlers[i]));

      // Формируем объект с данными
      const payload = { button: btn.id };

      if (btn.id === "buyBtn") {
        const goods = document.getElementById("goodsInput").value.trim();
        const qty = document.getElementById("qtyInput").value.trim();
        payload.goods = goods;
        payload.quantity = qty;
      }

      // Передаём JSON в PureScript
      resolve(JSON.stringify(payload));
    }

    buttons.forEach((btn, i) => btn.addEventListener("click", handlers[i]));
  });
}
