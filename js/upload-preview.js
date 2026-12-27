const previewImage = document.querySelector('.img-upload__preview img');
const effectsPreviews = document.querySelectorAll('.effects__preview');

const defaultImage = previewImage.src;

let currentImageUrl = null;

const resetPreview = () => {
  previewImage.src = defaultImage;

  effectsPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
  });

  if (currentImageUrl) {
    URL.revokeObjectURL(currentImageUrl);
    currentImageUrl = null;
  }
};

const setPreview = (file) => {
  resetPreview();

  currentImageUrl = URL.createObjectURL(file);

  previewImage.src = currentImageUrl;

  effectsPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${currentImageUrl}")`;
  });
};

export {previewImage, setPreview, resetPreview};
