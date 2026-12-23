'use strict';

/* Bài 22 - Chuyển đổi chế độ Sáng / Tối bằng CSS Variables và JavaScript.
   Tệp được nạp với thuộc tính defer trong index.html. */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('theme-toggle');
  const button = document.getElementById('btn-che-do');
  const status = document.getElementById('theme-status');
  const storageKey = 'ex22-theme';

  if (!toggle) return;

  function render(isDark) {
    document.body.classList.toggle('toi', isDark);
    toggle.setAttribute('aria-checked', String(isDark));
    toggle.setAttribute('aria-pressed', String(isDark));
    if (status) status.textContent = `Chế độ hiện tại: ${isDark ? 'Tối' : 'Sáng'}`;
  }

  function setTheme(isDark) {
    render(isDark);
    try {
      localStorage.setItem(storageKey, isDark ? 'toi' : 'sang');
    } catch (error) {
      /* Trình duyệt có thể chặn localStorage; bỏ qua và vẫn đổi chế độ bình thường. */
    }
  }

  let saved = null;
  try {
    saved = localStorage.getItem(storageKey);
  } catch (error) {
    saved = null;
  }
  render(saved === 'toi');

  toggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('toi');
    setTheme(isDark);
  });

  if (button) {
    button.addEventListener('click', () => {
      setTheme(!document.body.classList.contains('toi'));
    });
  }
});
