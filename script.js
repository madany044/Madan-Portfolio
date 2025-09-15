const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');
hamburger.addEventListener('click', function () {
  menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
});
