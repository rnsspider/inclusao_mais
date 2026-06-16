document.addEventListener('DOMContentLoaded', () => {
  const COOKIE_KEY = 'cookiesAccepted_v1';
  const delayEvento = 3000;

  const show = (el) => el.classList.add('show');
  const hide = (el) => el.classList.remove('show');

  /* ===== POPUP COOKIES ===== */
  const cookiePopup = document.getElementById('cookiePopup');
  const acceptBtn = cookiePopup.querySelector('.accept-btn');

  if (!localStorage.getItem(COOKIE_KEY)) {
    show(cookiePopup);
  }

  acceptBtn.addEventListener('click', () => {
    localStorage.setItem(COOKIE_KEY, 'true');
    hide(cookiePopup);
  });

  cookiePopup.addEventListener('click', (e) => {
    if (e.target === cookiePopup) hide(cookiePopup);
  });

  /* ===== POPUP EVENTO ===== */
  const eventPopup = document.getElementById('eventPopup');
  const closeEventBtn = document.getElementById('closeEventBtn');

  // Mostrar popup sempre que a página carregar
  setTimeout(() => show(eventPopup), delayEvento);

  closeEventBtn.addEventListener('click', () => hide(eventPopup));

  eventPopup.addEventListener('click', (e) => {
    if (e.target === eventPopup) hide(eventPopup);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hide(eventPopup);
  });
});
