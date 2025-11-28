document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 700,
    once: true,
    offset: 80,
    easing: 'ease-out-cubic'
  });

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const page = document.querySelector('.page');
  const dd = document.getElementById('dd');
  const hh = document.getElementById('hh');
  const mm = document.getElementById('mm');
  const ss = document.getElementById('ss');
  const message = document.getElementById('countdownMessage');

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  if (page && dd && hh && mm && ss) {
    const iso = page.getAttribute('data-event-datetime');
    const target = iso ? new Date(iso) : null;

    if (target && !isNaN(target)) {
      const tick = () => {
        const now = new Date();
        let diff = target - now;

        if (diff <= 0) {
          dd.textContent = '00';
          hh.textContent = '00';
          mm.textContent = '00';
          ss.textContent = '00';
          if (message) message.hidden = false;
          return;
        }

        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(totalSeconds / (3600 * 24));
        const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        dd.textContent = pad(days);
        hh.textContent = pad(hours);
        mm.textContent = pad(minutes);
        ss.textContent = pad(seconds);
      };

      tick();
      const interval = setInterval(() => {
        tick();
        if (message && message.hidden === false && dd.textContent === '00' && hh.textContent === '00' && mm.textContent === '00' && ss.textContent === '00') {
          clearInterval(interval);
        }
      }, 1000);
    } else {
      console.warn('Data do evento inválida. Use um ISO-8601, ex.: 2025-12-20T20:00:00-03:00');
    }
  }
});