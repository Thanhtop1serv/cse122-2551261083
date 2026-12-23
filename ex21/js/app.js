'use strict';

/* Điều khiển hiệu ứng ảnh cho khung .khung-anh (Bài 21).
   Tệp được nạp bằng thuộc tính defer trong index.html. */
document.addEventListener('DOMContentLoaded', () => {
  const image = document.getElementById('effect-image');
  const buttons = Array.from(document.querySelectorAll('.thanh-nut button[data-effect]'));
  const status = document.getElementById('effect-status');
  const caption = document.getElementById('effect-caption');

  if (!image || buttons.length === 0) return;

  const effectLabels = {
    none: 'Bản gốc',
    grayscale: 'Đen trắng',
    blur: 'Làm mờ',
    zoom: 'Phóng to'
  };

  function applyEffect(effect) {
    if (!Object.prototype.hasOwnProperty.call(effectLabels, effect)) return;

    image.dataset.effect = effect;

    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.effect === effect));
    });

    const label = effectLabels[effect];
    if (status) status.textContent = `Hiệu ứng hiện tại: ${label}`;
    if (caption) caption.textContent = `Ảnh minh họa — ${label}`;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedEffect = button.dataset.effect;
      if (!selectedEffect || button.getAttribute('aria-pressed') === 'true') return;
      applyEffect(selectedEffect);
    });
  });

  applyEffect(image.dataset.effect || 'none');
});
