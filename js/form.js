import {isEscapeKey} from './util.js';
import {resetScale} from './scale.js';
import {resetEffects} from './effects.js';
import {sendData} from './api.js';
import {showSuccessMessage, showErrorMessage} from './messages.js';
import {setPreview, resetPreview} from './upload-preview.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const form = document.querySelector('.img-upload__form');
const uploadInput = form.querySelector('.img-upload__input');
const uploadOverlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const hashtagInput = form.querySelector('.text__hashtags');
const commentInput = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error'
});

const getHashtags = (value) => {
  const text = value.trim().toLowerCase();

  return text === '' ? [] : text.split(/\s+/);
};

const validateHashtags = (value) =>
  getHashtags(value).every((hashtag) => HASHTAG_PATTERN.test(hashtag));

const validateHashtagsCount = (value) =>
  getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const validateUniqueHashtags = (value) => {
  const hashtags = getHashtags(value);

  return new Set(hashtags).size === hashtags.length;
};

const validateComment = (value) =>
  value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagInput,
  validateHashtags,
  'Некорректный хештег',
  3,
  true
);

pristine.addValidator(
  hashtagInput,
  validateHashtagsCount,
  'Нельзя указывать больше пяти хештегов',
  2,
  true
);

pristine.addValidator(
  hashtagInput,
  validateUniqueHashtags,
  'Хештеги не должны повторяться',
  1,
  true
);

pristine.addValidator(
  commentInput,
  validateComment,
  'Комментарий не должен превышать 140 символов'
);

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  form.reset();
  uploadInput.value = '';
  pristine.reset();

  resetScale();
  resetEffects();
  resetPreview();

  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (submitButton.disabled) {
    return;
  }
  if (isEscapeKey(evt)) {
    if (
      document.activeElement === hashtagInput ||
      document.activeElement === commentInput
    ) {
      return;
    }

    evt.preventDefault();
    closeUploadForm();
  }
}

const openUploadForm = () => {
  resetScale();

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};
uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length > 0) {
    setPreview(uploadInput.files[0]);
    openUploadForm();
  }
});

cancelButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadForm();
});

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  if (!pristine.validate() || submitButton.disabled) {
    return;
  }

  const formData = new FormData(form);

  submitButton.disabled = true;
  cancelButton.disabled = true;

  try {
    await sendData(formData);
    closeUploadForm();
    showSuccessMessage();
  } catch (error) {
    showErrorMessage();
  } finally {
    submitButton.disabled = false;
    cancelButton.disabled = false;
  }
});
