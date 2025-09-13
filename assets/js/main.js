const _li = document.querySelectorAll('li');

_li.forEach((li) => {
  li.addEventListener('mouseenter', () => {
    const icon = li.querySelector('.navColorIcon'); 
    if (icon) {
      icon.classList.add('fa-bounce'); 
    }
  });

  li.addEventListener('mouseleave', () => {
    const icon = li.querySelector('.navColorIcon');
    if (icon) {
      icon.classList.remove('fa-bounce'); 
    }
  });
});
