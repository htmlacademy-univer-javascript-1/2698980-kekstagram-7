import {isEscapeKey} from './util.js';

const ALERT_SHOW_TIME = 5000;

const showAlert = (message) => {
  const alert = document.createElement('div');

  alert.style.position = 'fixed';
  alert.style.zIndex = '1000';
  alert.style.top = '0';
  alert.style.left = '0';
  alert.style.right = '0';
  alert.style.padding = '15px';
  alert.style.fontSize = '20px';
  alert.style.textAlign = 'center';
  alert.style.backgroundColor = '#c0392b';
  alert.style.color = '#ffffff';

  alert.textContent = message;

  document.body.appendChild(alert);

  setTimeout(() => {
    alert.remove();
  }, ALERT_SHOW_TIME);
};

const showMessage = (type) => {
  const template = document.querySelector(`#${type}`).content;
  const message = template.querySelector(`.${type}`).cloneNode(true);
  const closeButton = message.querySelector(`.${type}__button`);

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown, true);
  };

  function onDocumentKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  closeButton.addEventListener('click', closeMessage);

  message.addEventListener('click', (evt) => {
    if (evt.target === message) {
      closeMessage();
    }
  });

  message.style.zIndex = '3';
  document.body.appendChild(message);
  document.addEventListener('keydown', onDocumentKeydown, true);
};

const showSuccessMessage = () => {
  showMessage('success');
};

const showErrorMessage = () => {
  showMessage('error');
};

export {showAlert, showSuccessMessage, showErrorMessage};
