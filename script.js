const categoryLinks = [...document.querySelectorAll('[data-category]')];
const searchInput = document.getElementById('searchInput');
const searchForm = document.getElementById('searchForm');
const emptyMessage = document.getElementById('emptyMessage');
const productGrid = document.getElementById('productGrid');
const sortSelect = document.getElementById('sortProducts');
const validCategories = new Set(['all', 'health', 'beauty', 'care', 'home', 'food', 'chemohim', 'bestsellers']);
const requestedCategory = new URLSearchParams(window.location.search).get('category');
let activeCategory = validCategories.has(requestedCategory) ? requestedCategory : 'all';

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
  const bestsellerCodes = window.SITE_CONFIG.bestsellerCodes;
  const filtered = window.CATALOG.filter(product => {
	const category = classifyProduct(product.name);
	const categoryMatches = activeCategory === 'all'
	  || category === activeCategory
	  || (activeCategory === 'chemohim' && /хемо\s*хим|хемоХИМ/i.test(product.name))
	  || (activeCategory === 'bestsellers' && bestsellerCodes.includes(product.code));
	return categoryMatches && (!query || `${product.name} ${product.code}`.toLowerCase().includes(query));
  });

  const sortBy = sortSelect.value;
  if (sortBy === 'name') {
	filtered.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
  } else if (sortBy === 'price-asc' || sortBy === 'price-desc') {
	const priceValue = product => Number((product.member || product.price || '').replace(/[^\d,]/g, '').replace(',', '.')) || 0;
	filtered.sort((a, b) => sortBy === 'price-asc' ? priceValue(a) - priceValue(b) : priceValue(b) - priceValue(a));
  }

  productGrid.innerHTML = filtered.map(cardTemplate).join('');
  emptyMessage.textContent = activeCategory === 'bestsellers' && bestsellerCodes.length === 0
	? 'Список бестселлеров появится после подтверждения популярных товаров.'
	: 'Товары не найдены';
  emptyMessage.style.display = filtered.length ? 'none' : 'block';
  if (window.RecentlyViewed) window.RecentlyViewed.render('recently-viewed');
}

productGrid.innerHTML = '';
categoryLinks.forEach(link => {
  const isActive = link.dataset.category === activeCategory;
  link.classList.toggle('active', isActive);
  link.setAttribute('aria-pressed', String(isActive));
});
categoryLinks.forEach(link => {
  link.addEventListener('click', event => {
	event.preventDefault();
	activeCategory = link.dataset.category;
	categoryLinks.forEach(item => {
	  const isActive = item.dataset.category === activeCategory;
	  item.classList.toggle('active', isActive);
	  item.setAttribute('aria-pressed', String(isActive));
	});
	history.replaceState(null, '', activeCategory === 'all' ? '#catalog' : `?category=${encodeURIComponent(activeCategory)}#catalog`);
	renderProducts();
	document.getElementById('catalog').scrollIntoView({ behavior:'smooth', block:'start' });
  });
});

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  renderProducts();
  document.getElementById('catalog').scrollIntoView({ behavior:'smooth' });
});

searchInput.addEventListener('input', renderProducts);
sortSelect.addEventListener('change', renderProducts);

function configureContactLinks() {
  const config = window.SITE_CONFIG;
  const message = encodeURIComponent(config.whatsappMessage);
  document.querySelectorAll('[data-whatsapp]').forEach(link => {
	link.href = `https://wa.me/${config.whatsappNumber}?text=${message}`;
  });
  document.querySelectorAll('[data-map]').forEach(link => {
	link.href = config.mapUrl;
  });
  document.querySelectorAll('[data-site-address]').forEach(address => {
	address.textContent = `г. Астана, ${config.address}`;
  });
  document.querySelectorAll('[data-site-phone]').forEach(phone => {
	phone.textContent = `WhatsApp: ${config.whatsappDisplay}`;
  });
  document.querySelectorAll('[data-social-url]').forEach(link => {
	const url = config[link.dataset.socialUrl];
	link.hidden = !url;
	if (url) link.href = url;
  });
  document.querySelectorAll('.youtube-link-placeholder').forEach(placeholder => {
	placeholder.hidden = Boolean(config.youtubeUrl);
  });
}

function setupHeroSlider() {
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.hero-dot')];
  let activeSlide = 0;

  function showSlide(index) {
	activeSlide = (index + slides.length) % slides.length;
	slides.forEach((slide, slideIndex) => {
	  const isActive = slideIndex === activeSlide;
	  slide.hidden = !isActive;
	  slide.classList.toggle('is-active', isActive);
	  dots[slideIndex].classList.toggle('is-active', isActive);
	  if (isActive) dots[slideIndex].setAttribute('aria-current', 'true');
	  else dots[slideIndex].removeAttribute('aria-current');
	});
  }

  document.querySelectorAll('[data-slide-direction]').forEach(button => {
	button.addEventListener('click', () => showSlide(activeSlide + Number(button.dataset.slideDirection)));
  });
  dots.forEach((button, index) => button.addEventListener('click', () => showSlide(index)));
}

configureContactLinks();
setupHeroSlider();
renderProducts();
