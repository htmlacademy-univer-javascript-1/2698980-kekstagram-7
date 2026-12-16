const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const scaleValue = document.querySelector('.scale__control--value');
const image = document.querySelector('.img-upload__preview img');

const scaleImage = (value) => {
  scaleValue.value = `${value}%`;
  scaleValue.setAttribute('value', `${value}%`);
  image.style.transform = `scale(${value / 100})`;
};

const resetScale = () => {
  scaleImage(MAX_SCALE);
};

scaleSmaller.addEventListener('click', () => {
  const currentValue = parseInt(scaleValue.value, 10);
  const newValue = Math.max(currentValue - SCALE_STEP, MIN_SCALE);

  scaleImage(newValue);
});

scaleBigger.addEventListener('click', () => {
  const currentValue = parseInt(scaleValue.value, 10);
  const newValue = Math.min(currentValue + SCALE_STEP, MAX_SCALE);

  scaleImage(newValue);
});

resetScale();

export {resetScale};
