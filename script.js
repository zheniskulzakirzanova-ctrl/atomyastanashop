const categoryLinks = [...document.querySelectorAll('.category-nav a')];
const searchInput = document.getElementById('searchInput');
const searchForm = document.getElementById('searchForm');
const emptyMessage = document.getElementById('emptyMessage');
const productGrid = document.getElementById('productGrid');
let activeCategory = 'all';

function classifyProduct(name) {
  const value = name.toLowerCase();
  if (/хемо|витамин|фермент|пробиотик|лютеин|омега|коллаген|кальций|бад|здоров/.test(value)) return 'health';
  if (/кофе|чай|напит|сок|продукт|шокол|печень|лапша|крем-суп|сахар|кукуруз|греч|рис/.test(value)) return 'food';
  if (/шампунь|паста|мыло|лосьон|гель|гигиен|зубн|скалп|орал|дезод|влажн|перчатк|стираль|порошок|чист|средство/.test(value)) return 'care';
  if (/крем|маска|сыворотк|космет|пудр|помад|туш|тейло|тон|мист|сия|уход|skin|макияж|beauty/.test(value)) return 'beauty';
  if (/постель|полотенц|посуда|для дома|хозяй|веник|мусор|контейнер|пленк|суш/.test(value)) return 'home';
  return 'care';
}

function getDescription(productName, category) {
  const name = productName.toLowerCase();
  if (/хемо/.test(name)) return 'Комплекс для поддержки иммунитета и поддержания естественного баланса организма.';
  if (/витамин|лютеин|омега|пробиотик|коллаген|кальций|железо|фермент/.test(name)) return 'Пищевая добавка для ежедневного пополнения полезных веществ и поддержки здоровья.';
  if (/кофе/.test(name)) return 'Ароматный напиток для бодрого начала дня и приятного перерыва.';
  if (/чай|напит|сок/.test(name)) return 'Освежающий напиток для повседневного употребления.';
  if (/шампунь|маска/.test(name) && category === 'care') return 'Средство бережно очищает и ухаживает за волосами при регулярном использовании.';
  if (/паста|орал|зуб/.test(name)) return 'Средство для ежедневного ухода за зубами и свежести полости рта.';
  if (/крем|сыворотк|маска|мист|лоци|спрей/.test(name)) return 'Уходовый продукт для увлажнения, питания и комфортного состояния кожи.';
  if (/стираль|порошок|чист|средство|хозяй/.test(name)) return 'Практичное средство для чистоты дома и бережного ухода за вещами.';
  if (/полотенц|постель|посуда|контейнер/.test(name)) return 'Практичный товар для дома, удобный в ежедневном использовании.';
  if (category === 'food') return 'Продукт для ежедневного меню с удобной порционной упаковкой.';
  if (category === 'health') return 'Товар для поддержки здоровья и комфортного самочувствия.';
  if (category === 'beauty') return 'Косметическое средство для регулярного ухода и создания ухоженного образа.';
  if (category === 'home') return 'Практичное решение для удобства и чистоты в доме.';
  return 'Средство для ежедневного ухода и комфортного использования.';
}

function cardTemplate(product) {
  const categoryNames = { health:'Здоровье', beauty:'Красота', care:'Уход', home:'Для дома', food:'Еда' };
  const category = classifyProduct(product.name);
  const description = getDescription(product.name, category);
  const image = product.img.startsWith('//') ? 'https:' + product.img : product.img;
  const price = (product.member || product.price || '').replace(/,00$/, '').replace(/\s+/g, ' ');
  const nonMember = (product.nonMember || '').replace(/,00$/, '').replace(/\s+/g, ' ');
  const pv = (product.pv || '').replace(/\s+/g, ' ');
  const detailUrl = `product.html?code=${encodeURIComponent(product.code)}`;
  return `<article class="product-card" data-category="${category}" data-name="${product.name}">
	<a class="product-image" href="${detailUrl}"><img src="${image}" alt="${product.name}" loading="lazy"></a>
	<div class="product-info"><p class="product-category">${categoryNames[category]}</p><h2><a href="${detailUrl}">${product.name}</a></h2><p class="product-description">${description}</p><div class="product-prices"><div><span>Цена до регистрации</span><strong>${nonMember ? nonMember + ' ₸' : '—'}</strong></div><div><span>Цена для участников</span><strong class="member-price">${price ? price + ' ₸' : '—'}</strong></div><div><b>${pv ? pv + ' PV' : ''}</b></div></div><p class="product-subtitle">Артикул ${product.code}</p><div class="product-bottom"><a class="add-cart" href="${detailUrl}" aria-label="Открыть описание ${product.name}">→</a></div></div>
  </article>`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = window.CATALOG.filter(product => {
	const category = classifyProduct(product.name);
	return (activeCategory === 'all' || category === activeCategory) && (!query || product.name.toLowerCase().includes(query));
  });

  productGrid.innerHTML = filtered.map(cardTemplate).join('');
  emptyMessage.style.display = filtered.length ? 'none' : 'block';
}

productGrid.innerHTML = '';
categoryLinks.forEach(link => {
  link.addEventListener('click', event => {
	event.preventDefault();
	categoryLinks.forEach(item => item.classList.remove('active'));
	link.classList.add('active');
	activeCategory = link.dataset.category;
	renderProducts();
  });
});

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  renderProducts();
  document.getElementById('catalog').scrollIntoView({ behavior:'smooth' });
});

searchInput.addEventListener('input', renderProducts);
renderProducts();
