(function () {
  const FAV_KEY = 'multijeux.favs';
  const grid = document.getElementById('grid');
  const search = document.getElementById('search');
  let favs = [];
  try { favs = JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { favs = []; }

  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) { /* stockage indisponible */ }
  }

  function render() {
    const q = (search.value || '').trim().toLowerCase();
    const list = GAMES
      .filter(g => !q || g.title.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q))
      .sort((a, b) => (favs.includes(b.id) ? 1 : 0) - (favs.includes(a.id) ? 1 : 0));

    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<p class="empty-msg">Aucun jeu trouvé 🤷</p>';
      return;
    }
    for (const g of list) {
      const card = document.createElement('a');
      card.className = 'game-card';
      card.href = g.url;

      const emoji = document.createElement('div');
      emoji.className = 'emoji';
      emoji.textContent = g.emoji;

      const title = document.createElement('h3');
      title.textContent = g.title;

      const desc = document.createElement('p');
      desc.textContent = g.desc;

      const fav = document.createElement('button');
      fav.className = 'fav' + (favs.includes(g.id) ? ' active' : '');
      fav.textContent = favs.includes(g.id) ? '⭐' : '☆';
      fav.title = 'Ajouter aux favoris';
      fav.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        favs = favs.includes(g.id) ? favs.filter(f => f !== g.id) : [...favs, g.id];
        saveFavs();
        render();
      });

      card.append(emoji, title, desc, fav);
      grid.appendChild(card);
    }
  }

  search.addEventListener('input', render);
  render();
})();
