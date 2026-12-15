// Imágenes en /public/img: {id}-1.jpg a {id}-4.jpg, hero.jpg, everyday.jpg, cat-{categoria}.jpg
export const cats = ['Crossbody', 'Shoulder', 'Tote', 'Pouch'];
export const products = [
  { id: 'weekend-tote', name: 'The Weekend Tote', price: 75, cat: 'Tote', img: ['/img/weekend-tote.png','/img/everyday-hobo.png']},
  { id: 'everyday-hobo', name: 'The Everyday Hobo', price: 89, cat: 'Shoulder', img: ['/img/everyday-hobo.png','/img/weekend-tote.png'] },
  { id: 'daily-crossbody', name: 'The Daily Crossbody', price: 65, cat: 'Crossbody', img: ['/img/daily-crossbody.png'] },
  { id: 'easy-pouch', name: 'The Easy Pouch', price: 49, cat: 'Pouch', img: ['/img/easy-pouch.png'] },
  { id: 'city-tote', name: 'The City Tote', price: 79, cat: 'Tote', img: ['/img/hero.png','/img/hero-prod.webp'] },
  { id: 'forma-01', name: 'Forma 01', price: 89, cat: 'Shoulder', img: ['/img/hero-prod.webp','/img/hero.png'] },
  { id: 'field-crossbody', name: 'The Field Crossbody', price: 69, cat: 'Crossbody', img: [] },
  { id: 'soft-pouch', name: 'The Soft Pouch', price: 39, cat: 'Pouch', img: [] },
];

export const catImg = {
  Crossbody: '/img/cat-crossbody.webp', // bolsos cruzados
  Shoulder: '/img/cat-shoulder.webp',  // bolsos de hombro
  Tote: '/img/cat-tote.webp',  // bolsos de tela
  Pouch: '/img/cat-pouch.webp',  // bolsas tipo sobre
};