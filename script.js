const butYes = document.querySelector('.yes');
const butNo = document.querySelector('.no');
const text = document.querySelector('.text');


butYes.addEventListener('click', () => {
    text.textContent = 'молодец❤️';
});

butNo.addEventListener('click', () => {
    text.textContent = 'нет';
});

butNo.addEventListener('click', () => {
  butNo.style.display = 'none';
});

butNo.addEventListener('mousemove', (e) => {
  const rect = butNo.getBoundingClientRect();

  // центр кнопки
  const btnX = rect.left + rect.width / 2;
  const btnY = rect.top + rect.height / 2;

  // позиция курсора
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  // направление от курсора
  const dx = btnX - mouseX;
  const dy = btnY - mouseY;

  // насколько сильно убегать
  const moveX = dx * 0.9;
  const moveY = dy * 0.9;

  butNo.style.position = 'absolute';
  butNo.style.left = rect.left + moveX + 'px';
  butNo.style.top = rect.top + moveY + 'px';
});