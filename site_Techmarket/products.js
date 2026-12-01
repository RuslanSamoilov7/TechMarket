const ALL_PRODUCTS = [
    {
        title: 'Смартфон Apple iPhone 17 Pro 256 ГБ синий',
        price: 115000,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/0/0/52638c2ec9081602278dae9e3fe6844a/caef1b85893bb11bb88e2ebbce8d78897e4e4964ab484e4476e359d6e82c7097.jpg.webp',
        description: 'ядер - 6, 12 ГБ, 1 SIM, Super Retina XDR, 2622x1206, камера 48+48+48 Мп, NFC, 5G',
        url: 'Catalog/Catalog1-1.html'
    },
    {
        title: 'Смартфон Samsung Galaxy S25 FE 512 ГБ черный',
        price: 55550,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/wm/0/0/2acbcbd3b4b378e3753b4c95fe49d57c/6861bc85533e49d68008f81d6b4365cfb486205f1e56d3732d29a14bbd51a930.jpg.webp',
        description: '10 ядер, 8 ГБ, 2 SIM, Dynamic LTPO AMOLED 2X, камера 50+8+12 Мп, NFC, 5G',
        url: 'Catalog/Catalog2-1.html'
    },
    {
        title: 'Накладка Pitaka Ultra-Slim Case для Apple iPhone 17 Pro Max',
        price: 3999,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/320/250/d433ec87468ecb718d503d7dc9c1c84d/7aa7b9668fdc0a305edadd1976eb97e9bff7db139db55ed0ce3b0f9e9e30c2e7.jpg.webp',
        description: 'Совместимость: Apple iPhone 17 Pro Max. Материал: кевлар.',
        url: 'Catalog/Catalog3-1.html'
    },
    {
        title: 'Накладка Samsung Clear Case для Samsung Galaxy A56 прозрачный',
        price: 599,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/500/500/d3d1fdefc464714e2e25d805b5b5300c/7b9479cc4020d86b57de1a32cb8f8bc088ad59574ea2282b5fcedbbb0889913d.jpg.webp',
        description: 'Совместимость: Samsung Galaxy A56. Материал: ПК, ТПУ.',
        url: 'Catalog/Catalog4-1.html'
    },
    {
        title: 'Наушники TWS Xiaomi Redmi Buds 6 Play черный 2024',
        price: 899,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/500/500/edaae378610884308d084aa079f680ea/ce965153b8846d269e7e4aab780b39841cfe7a90dd1f8d26a5ff80d16f301e0a.jpg.webp',
        description: 'драйверы - 10 мм, Bluetooth 5.4, IPX4, до 7.5 ч работы',
        url: 'Catalog/Catalog5-1.html'
    },
    {
        title: 'Портативная колонка JBL Charge 6, черный',
        price: 12990,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/500/500/3ba68d37fb39ad421183aa5572d4e030/c946cb7e21d8903de8e100ec2d58ed2a03440ac64dfe009e4694506711371b1e.jpg.webp',
        description: '45 Вт, Bluetooth 5.4, IP68, до 28 ч работы, Auracast',
        url: 'Catalog/Catalog6-1.html'
    },
    {
        title: 'Фитнес-браслет Xiaomi Smart Band 10',
        price: 2999,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/500/500/24d4e0ff839e899371cb8253a87d88db/233b16db498c1ceb275ed36d54b4a96fa6d508afb8a0cef8a392a4408f27b3aa.jpg.webp',
        description: '1.72" AMOLED, IP68, до 21 дня работы',
        url: 'Catalog/Catalog7-1.html'
    },
    {
        title: 'Смарт-часы HUAWEI WATCH GT 6 Pro 46 mm',
        price: 19999,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/wm/0/0/891090c540278bbd1885e64ed6e081f7/b5c2c5363e1aa5ddf78130ca0a97ba36de62a1dff4ef5012e0944c5c0ccf52df.jpg.webp',
        description: '1.47" AMOLED, титан, до 21 дня, ЭКГ',
        url: 'Catalog/Catalog8-1.html'
    },
    {
        title: 'Портативный аккумулятор Xiaomi BHR9126GL черный',
        price: 1999,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/500/500/b22d4272724bbf30298e9d74d825f640/ea817470048c67afec55251faf4801cf50f35cc087fd7e557d8c46046c403bfd.jpg.webp',
        description: '30000 мА·ч, 18 Вт, USB-C + 2× USB-A',
        url: 'Catalog/Catalog9-1.html'
    },
    {
        title: 'Беспроводное зарядное устройство DEPPA Qi MagSafe Charger белый',
        price: 999,
        image: 'https://c.dns-shop.ru/thumb/st4/fit/wm/0/0/f8fb4035b35baded9e66d6c3ec75aa79/31cbb198360fc3efafb06a0359076c422bf942a6a719712f1f995bfc98aa13b1.jpg.webp',
        description: '15 Вт, Qi2, для iPhone с MagSafe',
        url: 'Catalog/Catalog10-1.html'
    },
    {
        title: 'Смартфон Samsung Galaxy A17 128 ГБ черный',
        price: 15499,
        image: 'https://c.dns-shop.ru/thumb/st1/fit/wm/0/0/2ea7f9041f766080f4a581f71b3a99cc/eb7c91fad4ab7862ab7f353bc066f0a2b01d40dac49b5bfb2937e8708f46ac32.jpg.webp',
        description: '6.7" Super AMOLED, Helio G99, 6/128 ГБ',
        url: 'Catalog/Catalog11-1.html'
    }
];

window.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    if (!searchForm || !searchInput) return;

    const isInCatalogFolder = window.location.pathname.includes('/Catalog/');

    const dropdown = document.createElement('div');
    dropdown.id = 'search-dropdown';
    dropdown.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        margin-top: 8px;
        background: #fff;
        border: 2px solid #f7cdcd;
        border-radius: 10px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.12);
        max-height: 360px;
        overflow-y: auto;
        z-index: 999;
        display: none;
        width: 320px;
    `;
    
    searchForm.style.position = 'relative';
    searchForm.appendChild(dropdown);

    function renderDropdown(query) {
        const q = query.trim().toLowerCase();
        if (!q) {
            dropdown.style.display = 'none';
            return;
        }

        const matches = ALL_PRODUCTS.filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        ).slice(0, 6);

        if (matches.length === 0) {
            dropdown.innerHTML = `<div style="padding:14px;color:#999;">Ничего не найдено</div>`;
            dropdown.style.display = 'block';
            return;
        }

        dropdown.innerHTML = matches.map(p => {
            const url = isInCatalogFolder ? p.url.replace('Catalog/', '') : p.url;
            return `
                <a href="${url}" style="display:flex; gap:12px; padding:10px 14px; text-decoration:none; color:#2c3e50; border-bottom:1px solid #f0f0f0; transition: background 0.2s;" onmouseover="this.style.background='#fdf5f5'" onmouseout="this.style.background='transparent'">
                    <img src="${p.image}" alt="" style="width:40px; height:40px; object-fit:contain; flex-shrink:0;">
                    <div style="min-width:0; display: flex; flex-direction: column; justify-content: center;">
                        <div style="font-weight:600; font-size:13px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${p.title}</div>
                        <div style="font-size:12px; color:#c97b7b; font-weight:700;">${p.price.toLocaleString()} ₽</div>
                    </div>
                </a>
            `;
        }).join('');
        dropdown.style.display = 'block';
    }

    searchInput.addEventListener('input', () => {
        renderDropdown(searchInput.value);
    });

    searchInput.addEventListener('blur', () => {
        setTimeout(() => { dropdown.style.display = 'none'; }, 150);
    });

    searchInput.addEventListener('focus', () => {
        if (searchInput.value.trim()) renderDropdown(searchInput.value);
    });

    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const first = dropdown.querySelector('a');
        if (first) {
            window.location.href = first.getAttribute('href');
        }
    });
});