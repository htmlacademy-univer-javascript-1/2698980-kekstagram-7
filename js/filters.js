import {renderPictures} from './pictures.js';
import {debounce} from './util.js';

const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;

const filters = document.querySelector('.img-filters');
const defaultFilter = filters.querySelector('#filter-default');
const randomFilter = filters.querySelector('#filter-random');
const discussedFilter = filters.querySelector('#filter-discussed');

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();

  for (let i = shuffledPhotos.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    const temporaryPhoto = shuffledPhotos[i];
    shuffledPhotos[i] = shuffledPhotos[randomIndex];
    shuffledPhotos[randomIndex] = temporaryPhoto;
  }

  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

const getDiscussedPhotos = (photos) =>
  photos.slice().sort((firstPhoto, secondPhoto) =>
    secondPhoto.comments.length - firstPhoto.comments.length
  );

const setActiveFilter = (button) => {
  const activeButton = filters.querySelector('.img-filters__button--active');

  activeButton.classList.remove('img-filters__button--active');
  button.classList.add('img-filters__button--active');
};

const initFilters = (photos) => {
  filters.classList.remove('img-filters--inactive');

  const debouncedRender = debounce(renderPictures, RERENDER_DELAY);

  defaultFilter.addEventListener('click', () => {
    setActiveFilter(defaultFilter);
    debouncedRender(photos);
  });

  randomFilter.addEventListener('click', () => {
    setActiveFilter(randomFilter);
    debouncedRender(getRandomPhotos(photos));
  });

  discussedFilter.addEventListener('click', () => {
    setActiveFilter(discussedFilter);
    debouncedRender(getDiscussedPhotos(photos));
  });
};

export {initFilters};
