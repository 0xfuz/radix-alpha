export function cameraControls(lang) {
  const range = (key, title, min, max, start)=>'<label class="scene-value">' + title + '<input dir="ltr" type="range" data-camera="' + key + '" min="' + min + '" max="' + max + '" value="' + start + '"><output dir="ltr"></output></label>';
  return '<div class="byte-camera">' + range("turn", lang === "ar" ? "الدوران" : "Rotate", -35, 35, -12) + range("zoom", lang === "ar" ? "التقريب" : "Zoom", 75, 115, 100) + "</div>";
}
export function byteCamera(host) {
  const deck = host.querySelector(".cm-deck");
  const inputs = Array.from(deck.querySelectorAll("[data-camera]"));
  function update(reset = false) {
    for (const input of inputs){
      if (reset) input.value = input.defaultValue;
      const turn = input.dataset.camera === "turn";
      const value = input.valueAsNumber;
      input.disabled = deck.classList.contains("flat");
      input.nextElementSibling.textContent = value + (turn ? "°" : "%");
      deck.style.setProperty(turn ? "--turn" : "--zoom", turn ? value + "deg" : String(value / 100));
      if (turn) deck.classList.toggle("reverse", value > 0);
    }
  }
  inputs.forEach((input)=>input.oninput = ()=>update());
  update();
  return update;
}
