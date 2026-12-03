(function () {
  const storageKey = 'atomyastana-recently-viewed';
  const maxItems = 8;

  function getCodes() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return Array.isArray(saved) ? saved.filter(code => typeof code === 'string') : [];
    } catch (error) {
      console.warn('Не удалось прочитать историю просмотров:', error);
      return [];
    }
  }

  function record(code) {
    const codes = getCodes().filter(savedCode => savedCode !== code);
    codes.unshift(code);
    try {
      localStorage.setItem(storageKey, JSON.stringify(codes.slice(0, maxItems)));
    } catch (error) {
      console.warn('Не удалось сохранить историю просмотров:', error);
    }
  }

  function render(containerId) {
    const section = document.getElementById(containerId);
    const grid = section && section.querySelector('.recent-products-grid');
    if (!section || !grid || !Array.isArray(window.CATALOG)) return;

    const products = getCodes()
      .map(code => window.CATALOG.find(product => product.code === code))
      .filter(Boolean)
      .slice(0, maxItems);

    grid.replaceChildren();
    section.hidden = products.length === 0;

    products.forEach(product => {
      const link = document.createElement('a');
      link.className = 'recent-product';
      link.href = `product.html?code=${encodeURIComponent(product.code)}`;

      const image = document.createElement('img');
      image.src = product.img.startsWith('//') ? `https:${product.img}` : product.img;
      image.alt = '';
      image.loading = 'lazy';

      const name = document.createElement('span');
      name.className = 'recent-product-name';
      name.textContent = product.name;

      const price = document.createElement('strong');
      price.textContent = `${(product.member || product.price || 'Цена уточняется').replace(/,00$/, '').replace(/\s+/g, ' ')}${product.member || product.price ? ' ₸' : ''}`;

      link.append(image, name, price);
      grid.append(link);
    });
  }

  window.RecentlyViewed = { record, render };
})();
