const hexInput = document.getElementById('hexInput');
const inputColor = document.getElementById('inputColor');
const slider = document.getElementById('slider');
const sliderText = document.getElementById('sliderText');
const alteredColor = document.getElementById('alteredColor');
const alteredColorText = document.getElementById('alteredColorText');
const lightenText = document.getElementById('lightenText');
const darkenText = document.getElementById('darkenText');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
  if (toggleBtn.classList.contains('toggled')) {
    toggleBtn.classList.remove('toggled');
    lightenText.classList.remove('unselected');
    darkenText.classList.add('unselected');
  } else {
    toggleBtn.classList.add('toggled');
    lightenText.classList.add('unselected');
    darkenText.classList.remove('unselected');
  }

  reset();
});

hexInput.addEventListener('keyup', () => {
  const hex = hexInput.value;
  if (!isValidHex(hex)) return;

  const strippedHex = hex.replace('#', '');
  inputColor.style.backgroundColor = `#${strippedHex}`;

  reset();
});

//Checking if hex is valid
const isValidHex = (hex) => {
  if (!hex) return false;
  const strippedHex = hex.replace('#', '');
  return strippedHex.length === 3 || strippedHex.length === 6;
};

//Converting hex to rgb
const hexToRgb = (hex) => {
  if (!isValidHex(hex)) return;
  const strippedHex = hex.replace('#', '');

  if (strippedHex.length === 3) {
    const r = parseInt(strippedHex[0] + strippedHex[0], 16);
    const g = parseInt(strippedHex[1] + strippedHex[1], 16);
    const b = parseInt(strippedHex[2] + strippedHex[2], 16);
    return { r, g, b };
  }

  const r = parseInt(strippedHex.slice(0, 2), 16);
  const g = parseInt(strippedHex.slice(2, 4), 16);
  const b = parseInt(strippedHex.slice(4, 6), 16);
  return { r, g, b };
};

//Converting rgb to hex
const rgbToHex = (r, g, b) =>
  '#' + [r, g, b].map((value) => value.toString(16).padStart(2, '0')).join('');

// alter color by percentage (-100 .. 100)
const alterColor = (hex, percentage) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;

  const { r, g, b } = rgb;
  const amount = Math.round((percentage / 100) * 255);

  const newR = increaseWithinRange(r, amount);
  const newG = increaseWithinRange(g, amount);
  const newB = increaseWithinRange(b, amount);
  return rgbToHex(newR, newG, newB);
};

//Checking if value is within range
const increaseWithinRange = (value, amount) => {
  const newVal = value + amount;
  if (newVal < 0) return 0;
  return newVal > 255 ? 255 : newVal;
};

//Adding an event listener to the slider
slider.addEventListener('input', () => {
  const sliderValue = Number(slider.value);

  if (!isValidHex(hexInput.value)) return;

  sliderText.textContent = `${sliderValue}%`;

  //Calculating appropriate color value between positive or negative values
  const valueAddition = toggleBtn.classList.contains('toggled')
    ? `-${sliderValue}`
    : `${sliderValue}`;

  const resultHex = alterColor(hexInput.value, valueAddition);
  if (!resultHex) return;

  alteredColor.style.backgroundColor = resultHex;
  alteredColorText.innerText = `Altered Color ${resultHex}`;
});

//Reset function
const reset = () => {
  slider.value = 0;
  sliderText.innerText = '0%';
  alteredColor.style.backgroundColor = hexInput.value;
  alteredColorText.innerText = `Altered Color ${hexInput.value}`;
};
