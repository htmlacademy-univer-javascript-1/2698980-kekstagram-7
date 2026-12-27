import {previewImage} from './upload-preview.js';

const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const scale = document.querySelector('.img-upload__scale');
const scaleSmaller = scale.querySelector('.scale__control--smaller');
const scaleBigger = scale.querySelector('.scale__control--bigger');
const scaleValue = scale.querySelector('.scale__control--value');

const scaleImage = (value) => {
  scaleValue.value = `${value}%`;
  scaleValue.setAttribute('value', scaleValue.value);
  previewImage.style.transform = `scale(${value / MAX_SCALE})`;
};

const resetScale = () => {
  scaleImage(MAX_SCALE);
};

const changeScale = (step) => {
  const currentValue = parseInt(scaleValue.value, 10);
  const newValue = Math.min(MAX_SCALE, Math.max(MIN_SCALE, currentValue + step));

  scaleImage(newValue);
};

scaleSmaller.addEventListener('click', () => {
  changeScale(-SCALE_STEP);
});

scaleBigger.addEventListener('click', () => {
  changeScale(SCALE_STEP);
});

resetScale();

export {resetScale};
