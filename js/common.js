(function () {
  window.GameShell = {
    bestKey(id) { return 'multijeux.best.' + id; },
    getBest(id) {
      try { return Number(localStorage.getItem(this.bestKey(id))) || 0; } catch (e) { return 0; }
    },
    setBest(id, value) {
      try { localStorage.setItem(this.bestKey(id), String(value)); } catch (e) { /* stockage indisponible */ }
    },
    swipe(el, handler) {
      let startX = 0, startY = 0;
      el.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      el.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
        handler(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
      }, { passive: true });
    },
  };
})();
