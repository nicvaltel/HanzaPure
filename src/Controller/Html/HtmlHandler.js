
// { "button": "statusBtn" }
// { "button": "buyBtn", "goods": "grain", "quantity": "10" }
export function _waitForClick() {
  return new Promise((resolve) => {

    const BUTTONS_NAMES = ["statusBtn", "tickBtn", "buyBtn", "sellBtn", "gotoBtn"];
    const buttons = BUTTONS_NAMES.map((btnName) => document.getElementById(btnName));
    const handlers = buttons.map((btn) => (() => cleanup(btn)));

    function cleanup(btn) {
      buttons.forEach((b, i) => b.removeEventListener("click", handlers[i]));
      const payload = resolvePaiload(btn)
      // Передаём JSON в PureScript
      resolve(JSON.stringify(payload));
    }

    buttons.forEach((btn, i) => btn.addEventListener("click", handlers[i]));
  });
}


function resolvePaiload(btn){
  const payload = { button: btn.id };
  if (btn.id === "buyBtn") {
      const goods = document.getElementById("buyGoodsInput").value.trim();
      const qty = document.getElementById("buyQtyInput").valueAsNumber;
      payload.goods = goods;
      payload.quantity = qty;
  } else if (btn.id === "sellBtn"){
      const goods = document.getElementById("sellGoodsInput").value.trim();
      const qty = document.getElementById("sellQtyInput").valueAsNumber;
      payload.goods = goods;
      payload.quantity = qty; 
  } else if (btn.id == "gotoBtn"){
      const port = document.getElementById("gotoPortInput").value.trim();
      payload.port = port;
  }
  return payload
}


export const _printLogMessage = function(msg){
  return function(){
    const div = document.getElementById("logBox");
    const p = document.createElement("p");
    p.textContent += msg;
    div.append(p);
    div.scrollTop = div.scrollHeight;
    // div.scrollTop = div.scrollHeight;
  }
}