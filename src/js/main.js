const iconeMenu = document.getElementById('menu-icon');
const menu = document.querySelector('.header__nav-list');

iconeMenu.addEventListener('click', () => {
  menu.classList.toggle('ativo');
});