const EFFECTS = {
  chrome: {
    filter: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: ''
  },
  sepia: {
    filter: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: ''
  },
  marvin: {
    filter: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%'
  },
  phobos: {
    filter: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px'
  },
  heat: {
    filter: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: ''
  }
};

const image = document.querySelector('.img-upload__preview img');
const effectsList = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.img-upload__effect-level');
const slider = document.querySelector('.effect-level__slider');
const effectValue = document.querySelector('.effect-level__value');
const originalEffect = document.querySelector('#effect-none');

let currentEffect = 'none';

noUiSlider.create(slider, {
  range: {
    min: 0,
    max: 100
  },
  start: 100,
  step: 1,
  connect: 'lower'
});

slider.noUiSlider.on('update', () => {
  if (currentEffect === 'none') {
    image.style.filter = '';
    effectValue.value = '';
    return;
  }

  const effect = EFFECTS[currentEffect];
  const value = Number(slider.noUiSlider.get());

  effectValue.value = value;
  image.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const applyEffect = (effectName) => {
  currentEffect = effectName;

  if (effectName === 'none') {
    effectLevel.classList.add('hidden');
    image.style.filter = '';
    effectValue.value = '';
    return;
  }

  const effect = EFFECTS[effectName];

  effectLevel.classList.remove('hidden');

  slider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    step: effect.step,
    start: effect.max
  });
};

effectsList.addEventListener('change', (evt) => {
  if (evt.target.name === 'effect') {
    applyEffect(evt.target.value);
  }
});

const resetEffects = () => {
  originalEffect.checked = true;
  applyEffect('none');
};

resetEffects();

export {resetEffects};
