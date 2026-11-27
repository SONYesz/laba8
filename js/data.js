const PRODUCTS = [
  { id: 'p1', slug: 'nike-air-force-1', name: 'Air Force 1 07', brand: 'Nike', category: 'lifestyle', price: 4999, old_price: 5599, stock: 12, sizes: [40, 41, 42, 43, 44], is_new: false, is_featured: true, image: 'images/af1.png', description: 'Класичні чорні кросівки на кожен день. Шкіряний верх і товста підошва з амортизацією.' },
  { id: 'p2', slug: 'jordan-1-retro-high', name: 'Air Jordan 1 Retro High', brand: 'Jordan', category: 'basketball', price: 7999, old_price: null, stock: 6, sizes: [41, 42, 43, 44, 45], is_new: true, is_featured: true, image: 'images/jordan1.png', description: 'Легендарна модель з високим верхом і впізнаваною червоно-білою колористикою.' },
  { id: 'p3', slug: 'adidas-samba-og', name: 'Samba OG', brand: 'Adidas', category: 'lifestyle', price: 4299, old_price: null, stock: 15, sizes: [39, 40, 41, 42, 43], is_new: true, is_featured: true, image: 'images/samba.png', description: 'Футбольна класика, яка стала вуличним трендом. Замшеві накладки та гумова підошва.' },
  { id: 'p4', slug: 'new-balance-550', name: 'New Balance 550', brand: 'New Balance', category: 'lifestyle', price: 5499, old_price: 6199, stock: 8, sizes: [40, 41, 42, 43, 44], is_new: false, is_featured: true, image: 'images/nb550.png', description: 'Баскетбольний стиль 80-х у сучасному виконанні.' },
  { id: 'p5', slug: 'nike-pegasus-41', name: 'Pegasus 41', brand: 'Nike', category: 'running', price: 5199, old_price: null, stock: 10, sizes: [40, 41, 42, 43, 44, 45], is_new: true, is_featured: false, image: 'images/pegasus.png', description: 'Універсальні кросівки для щоденного бігу з чутливою амортизацією.' },
  { id: 'p6', slug: 'adidas-adizero-boston', name: 'Adizero Boston 12', brand: 'Adidas', category: 'running', price: 6299, old_price: 6999, stock: 5, sizes: [41, 42, 43, 44], is_new: false, is_featured: false, image: 'images/adizero.png', description: 'Легкі та швидкі, для тренувань і стартів.' },
  { id: 'p7', slug: 'nike-sb-dunk-low', name: 'SB Dunk Low', brand: 'Nike', category: 'skate', price: 4799, old_price: null, stock: 9, sizes: [39, 40, 41, 42, 43, 44], is_new: false, is_featured: false, image: 'images/dunk-low.png', description: 'Скейт-версія Dunk з посиленою амортизацією та замшевим верхом.' },
  { id: 'p8', slug: 'new-balance-1080', name: 'Fresh Foam 1080', brand: 'New Balance', category: 'running', price: 6799, old_price: null, stock: 7, sizes: [40, 41, 42, 43, 44, 45, 46], is_new: true, is_featured: false, image: 'images/nb1080.png', description: 'Максимальний комфорт на довгих дистанціях.' },
];

const REVIEWS = [
  { product_id: 'p1', author: 'Олексій', rating: 5, text: 'Оригінал, розмір підійшов ідеально. Доставили за два дні.', date: '2026-10-02' },
  { product_id: 'p3', author: 'Марія', rating: 5, text: 'Дуже зручні, ношу кожен день. Рекомендую магазин!', date: '2026-10-10' },
  { product_id: 'p2', author: 'Денис', rating: 4, text: 'Класні кросівки, трохи тісні на початку, потім розносились.', date: '2026-10-18' },
];
