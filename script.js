const cards = Array.from(document.querySelectorAll('.card.skeleton'));

window.addEventListener('load', () => {
  cards.forEach((card, index) => {
    const delay = 220 + index * 90;
    window.setTimeout(() => {
      card.classList.remove('loading');
      card.classList.add('ready');
    }, delay);
  });
});

const favoriteButtons = document.querySelectorAll('.favorite-btn');

favoriteButtons.forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('liked');
  });
});

const categoryButtons = document.querySelectorAll('.cat-item');

categoryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    categoryButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
  });
});
