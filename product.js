function classifyProduct(name) {
  const value = name.toLowerCase();
  if (/хемо|витамин|фермент|пробиотик|лютеин|омега|коллаген|кальций|бад|здоров/.test(value)) return 'health';
  if (/кофе|чай|напит|сок|продукт|шокол|печень|лапша|сахар|кукуруз|греч|рис/.test(value)) return 'food';
  if (/шампунь|паста|мыло|лосьон|гель|гигиен|зубн|скалп|орал|дезод|влажн|перчатк|стираль|порошок|чист|средство/.test(value)) return 'care';
  if (/крем|маска|сыворотк|космет|пудр|помад|туш|тейло|тон|мист|сия|уход|макияж|beauty/.test(value)) return 'beauty';
  if (/постель|полотенц|посуда|для дома|хозяй|веник|мусор|контейнер|пленк|суш/.test(value)) return 'home';
  return 'care';
}

function getFullDescription(product, category) {
  const productName = product.name;
  const name = productName.toLowerCase();
  const categoryNames = { health:'здоровья и питания', beauty:'красоты', care:'личного ухода', home:'товаров для дома', food:'продуктов питания' };
  const quantity = productName.match(/\d+\s*(?:шт\.?|штук|пакет(?:иков|ов)?|таблеток|капсул|мл|кг|г|л)(?=\s|$|[),])/i);
  let introduction;
  let purpose;
  let features;
  let usage;
  let suitableFor;

  if (/зубн|паста|ополаскиватель|орал|зубн/.test(name)) {
	introduction = `${productName} — средство для ежедневной гигиены полости рта. Формат набора удобен для домашнего использования и позволяет заранее иметь запас продукта.`;
	purpose = 'Предназначено для включения в привычную ежедневную гигиену зубов и полости рта. У товара с пометкой «набор» состав и количество отдельных предметов следует сверить с упаковкой.';
	features = 'Практичный формат для регулярного ухода; точный состав, вкус и особенности формулы указаны изготовителем на оригинальной упаковке.';
	usage = 'Использовать по инструкции на упаковке. Не проглатывать; детям применять только под присмотром взрослых.';
	suitableFor = 'Для покупателей, которые выбирают средства повседневной гигиены или хотят приобрести набор для домашнего использования.';
  } else if (/шампунь|кондиционер|волос|скалп|для кудряв/.test(name)) {
	introduction = `${productName} — продукт для ухода за волосами${/скалп/.test(name) ? ' и кожей головы' : ''}. Назначение определяется типом средства, указанным в названии.`;
	purpose = /кондиционер|эссенция/.test(name) ? 'Используется как дополнительный этап ухода за волосами после мытья или в соответствии с рекомендациями производителя.' : 'Предназначен для очищения волос и ухода за ними во время мытья.';
	features = 'Подходит для включения в регулярный домашний уход. Информацию о типе волос, составе и особенностях формулы проверяйте на этикетке товара.';
	usage = 'Наносить и смывать согласно инструкции на упаковке. Избегать попадания в глаза.';
	suitableFor = 'Для повседневного ухода за волосами; подбирайте продукт с учётом собственных потребностей и рекомендаций изготовителя.';
  } else if (/витамин|лютеин|омега|пробиотик|коллаген|кальций|железо|фермент|хемо/.test(name)) {
	introduction = `${productName} — продукт категории Atomy «Здоровье». Название указывает на основное направление товара; состав и количество порций приведены на упаковке.`;
	purpose = 'Может использоваться как часть рациона в соответствии с маркировкой и рекомендациями производителя. Не заменяет полноценное питание и медицинскую консультацию.';
	features = 'Перед покупкой проверьте состав, размер порции, противопоказания и условия хранения на оригинальной упаковке. Не следует приписывать продукту лечебные свойства.';
	usage = 'Принимать только в соответствии с инструкцией производителя и не превышать указанную порцию. При беременности, хронических заболеваниях, приёме лекарств или сомнениях проконсультироваться со специалистом.';
	suitableFor = 'Для взрослых покупателей, которые внимательно изучили состав и рекомендации производителя и хотят дополнить свой обычный рацион.';
  } else if (/кофе|чай|напит|сок/.test(name)) {
	introduction = `${productName} — напиток из продуктовой линейки Atomy для дома, работы или поездок.`;
	purpose = 'Подходит для приготовления напитка и включения в повседневное меню. Вкусовые характеристики, состав и способ приготовления уточняйте по маркировке.';
	features = 'Удобный продукт для личного употребления или угощения гостей. Если в названии указано количество порций, оно приведено отдельно в описании упаковки.';
	usage = 'Готовить согласно инструкции на упаковке. Учитывать состав и возможные пищевые ограничения.';
	suitableFor = 'Для любителей напитков, которым важны удобство приготовления и понятная информация о составе.';
  } else if (/крем|маска|сыворотк|космет|пудр|помад|туш|тон|мист|лосьон|спрей|уход/.test(name)) {
	introduction = `${productName} — косметическое средство Atomy для ухода за кожей или создания макияжа, в зависимости от типа продукта.`;
	purpose = /макияж|пудр|помад|туш|тон/.test(name) ? 'Используется для макияжа и оформления образа. Оттенок и способ нанесения проверяйте по маркировке.' : 'Предназначено для ухода за кожей и может применяться как часть ежедневной косметической рутины.';
	features = 'Подробности о типе кожи, составе, оттенке и последовательности применения зависят от конкретного средства и указываются производителем на упаковке.';
	usage = 'Использовать согласно инструкции. Перед первым применением нового косметического средства рекомендуется проверить индивидуальную реакцию на небольшом участке кожи.';
	suitableFor = 'Для покупателей, которые подбирают косметику под свои предпочтения, тип кожи и привычный уход.';
  } else if (/стираль|порошок|чист|средство|мыло|гель|гигиен|дезод|перчатк/.test(name)) {
	introduction = `${productName} — практичное средство для дома или личного ухода, предназначение которого уточняется по виду товара в названии.`;
	purpose = /стираль|порошок|чист|средство/.test(name) ? 'Помогает выполнять повседневные задачи по уборке или уходу за вещами в соответствии с назначением продукта.' : 'Предназначено для регулярного личного ухода и поддержания чистоты.';
	features = 'Сверьте объём, состав, совместимость с поверхностями или тканями и меры предосторожности на этикетке конкретного товара.';
	usage = 'Применять только по инструкции производителя. Бытовую химию хранить отдельно от продуктов и вне доступа детей.';
	suitableFor = 'Для повседневных бытовых задач или ухода; выбирайте средство согласно его назначению и маркировке.';
  } else if (category === 'food') {
	introduction = `${productName} — продукт питания из ассортимента Atomy для повседневного меню.`;
	purpose = 'Подходит для употребления или приготовления в соответствии с назначением товара и инструкцией производителя.';
	features = 'Состав, пищевая ценность, аллергены и условия хранения могут различаться в зависимости от продукта. Перед употреблением ознакомьтесь с маркировкой.';
	usage = 'Соблюдать способ приготовления и условия хранения, указанные на упаковке.';
	suitableFor = 'Для покупателей, которым подходит состав продукта и которые хотят добавить его в свой рацион.';
  } else if (category === 'home') {
	introduction = `${productName} — товар для бытового использования из ассортимента Atomy.`;
	purpose = 'Предназначен для практичных повседневных задач дома; конкретное применение зависит от типа изделия.';
	features = 'Проверьте материал, размеры, количество предметов в комплекте и рекомендации по уходу на упаковке товара.';
	usage = 'Использовать по назначению и следовать рекомендациям производителя по уходу и хранению.';
	suitableFor = 'Для дома и повседневных хозяйственных задач.';
  } else {
	introduction = `${productName} — товар категории Atomy «${categoryNames[category]}». Ниже собрана полезная информация для знакомства с продуктом перед заказом.`;
	purpose = 'Назначение определяется типом товара и его маркировкой. Сверьте сведения на упаковке перед использованием.';
	features = 'Точное описание комплектации, материала или состава приводится производителем на этикетке конкретного товара.';
	usage = 'Использовать согласно инструкции производителя и рекомендациям на упаковке.';
	suitableFor = 'Для покупателей, которым подходит назначение и характеристики продукта.';
  }

  const format = quantity
	? `В названии товара указана фасовка/комплектация: ${quantity[0]}. Полный перечень содержимого и точный состав проверьте на упаковке.`
	: 'Фасовка, количество в комплекте и полный состав указаны производителем на оригинальной упаковке.';

  return { introduction, purpose, features, usage, suitableFor, format };
}

const params = new URLSearchParams(window.location.search);
const code = params.get('code');
const product = window.CATALOG.find(item => item.code === code);
const page = document.getElementById('productPage');

document.querySelectorAll('[data-whatsapp]').forEach(link => {
  const message = encodeURIComponent(window.SITE_CONFIG.whatsappMessage);
  link.href = `https://wa.me/${window.SITE_CONFIG.whatsappNumber}?text=${message}`;
});
document.querySelectorAll('[data-map]').forEach(link => {
  link.href = window.SITE_CONFIG.mapUrl;
});
document.querySelectorAll('[data-site-address]').forEach(address => {
  address.textContent = `г. Астана, ${window.SITE_CONFIG.address}`;
});
document.querySelectorAll('[data-site-phone]').forEach(phone => {
  phone.textContent = `WhatsApp: ${window.SITE_CONFIG.whatsappDisplay}`;
});
document.querySelectorAll('[data-social-url]').forEach(link => {
  const url = window.SITE_CONFIG[link.dataset.socialUrl];
  link.hidden = !url;
  if (url) link.href = url;
});
document.querySelectorAll('.youtube-link-placeholder').forEach(placeholder => {
  placeholder.hidden = Boolean(window.SITE_CONFIG.youtubeUrl);
});

if (!product) {
  document.getElementById('productNotFound').style.display = 'block';
} else {
  document.getElementById('productNotFound').style.display = 'none';
  window.RecentlyViewed.record(product.code);
  const category = classifyProduct(product.name);
  const categoryNames = { health:'Здоровье', beauty:'Красота', care:'Уход', home:'Для дома', food:'Еда' };
  const memberPrice = (product.member || product.price || '').replace(/,00$/, '').replace(/\s+/g, ' ');
  const nonMemberPrice = (product.nonMember || '').replace(/,00$/, '').replace(/\s+/g, ' ');
  const pv = (product.pv || '').replace(/\s+/g, ' ');
  const price = memberPrice ? memberPrice + ' ₸' : '—';
  const image = product.img.startsWith('//') ? 'https:' + product.img : product.img;
  const description = getFullDescription(product, category);
  const message = encodeURIComponent(`Здравствуйте! Интересует товар:\n${product.name}\nАртикул: ${product.code}\nЦена: ${price}`);
  const whatsappNumber = window.SITE_CONFIG.whatsappNumber;

  document.title = `${product.name} | Atomy Kazakhstan`;
	const canonicalUrl = `https://atomyastana.kz/product.html?code=${encodeURIComponent(product.code)}`;
  document.querySelector('link[rel="canonical"]').href = canonicalUrl;
  document.querySelector('meta[name="description"]').content = `${product.name}: описание, цены и заказ в Астане через WhatsApp. ${description.introduction}`;
  document.querySelector('meta[property="og:title"]').content = `${product.name} | Atomy Astana`;
  document.querySelector('meta[property="og:description"]').content = description.introduction;
  document.querySelector('meta[property="og:url"]').content = canonicalUrl;
  document.querySelector('meta[property="og:image"]').content = image;

  const productStructuredData = {
	'@context': 'https://schema.org',
	'@type': 'Product',
	name: product.name,
	image,
	description: `${description.introduction} ${description.features}`,
	sku: product.code,
	category: categoryNames[category],
	offers: {
	  '@type': 'Offer',
	  url: canonicalUrl,
	  priceCurrency: 'KZT',
	  price: memberPrice.replace(/\s/g, '').replace(',', '.'),
	  seller: { '@type': 'Store', name: 'Atomy Astana' }
	}
  };
  const structuredDataScript = document.createElement('script');
  structuredDataScript.type = 'application/ld+json';
  structuredDataScript.textContent = JSON.stringify(productStructuredData);
  document.head.appendChild(structuredDataScript);

  const breadcrumbStructuredData = {
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: [
	  {
		'@type': 'ListItem',
		position: 1,
		name: 'Главная',
		item: 'https://atomyastana.kz/'
	  },
	  {
		'@type': 'ListItem',
		position: 2,
		name: categoryNames[category],
		item: `https://atomyastana.kz/#catalog`
	  },
	  {
		'@type': 'ListItem',
		position: 3,
		name: product.name,
		item: canonicalUrl
	  }
	]
  };
  const breadcrumbScript = document.createElement('script');
  breadcrumbScript.type = 'application/ld+json';
  breadcrumbScript.textContent = JSON.stringify(breadcrumbStructuredData);
  document.head.appendChild(breadcrumbScript);

  page.innerHTML = `
	<div class="breadcrumbs"><a href="index.html">Главная</a><span> / </span><span>${categoryNames[category]}</span></div>
	<div class="product-detail">
	  <div class="detail-gallery"><img src="${image}" alt="${product.name}"></div>
	  <div class="detail-info">
		<p class="detail-category">${categoryNames[category]}</p>
		<h1>${product.name}</h1>
		<p class="detail-code">Артикул: ${product.code}</p>
		<div class="detail-prices">
		  <div><span>Цена до регистрации</span><strong>${nonMemberPrice ? nonMemberPrice + ' ₸' : '—'}</strong></div>
		  <div><span>Цена для участников</span><strong class="detail-member-price">${price}</strong></div>
		  ${pv ? `<div><b>${pv} PV</b></div>` : ''}
		</div>
		<a class="detail-whatsapp" href="https://wa.me/${whatsappNumber}?text=${message}" target="_blank" rel="noopener noreferrer">Заказать в WhatsApp</a>
	  </div>
	</div>
	<article class="detail-description">
	  <h2>Описание товара</h2>
	  <p class="detail-lead">${description.introduction}</p>
	  <div class="detail-sections">
		<section><h3>Назначение</h3><p>${description.purpose}</p></section>
		<section><h3>Особенности</h3><p>${description.features}</p></section>
		<section><h3>Кому подойдёт</h3><p>${description.suitableFor}</p></section>
		<section><h3>Фасовка и комплект</h3><p>${description.format}</p></section>
		<section><h3>Применение и хранение</h3><p>${description.usage}</p></section>
	  </div>
	</article>`;
  window.RecentlyViewed.render('recently-viewed');
}
