import {getData} from './api.js';
import {renderPictures} from './pictures.js';
import {showAlert} from './messages.js';
import './form.js';

getData()
  .then((photos) => {
    renderPictures(photos);
  })
  .catch(() => {
    showAlert('Не удалось загрузить фотографии. Попробуйте обновить страницу.');
  });
