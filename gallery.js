const playGallery = document.querySelector('#gallery');

if (playGallery && typeof Splide !== 'undefined') {
  new Splide(playGallery, {
    rewind: true,
    pagination: false,
    i18n: {
      prev: '이전 장면',
      next: '다음 장면',
      first: '첫 장면으로 이동',
      last: '마지막 장면으로 이동',
      carousel: '갤러리',
      slide: '장면'
    }
  }).mount();
}
