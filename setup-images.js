 const fs = require('fs');
const path = require('path');
const folders = ['public/images/cars', 'public/images/destinations'];
const dummyFiles = ['public/images/cars/mobil1.png', 'public/images/cars/mobil2.png', 'public/images/destinations/wisata1.png', 'public/images/destinations/wisata2.png', 'public/images/placeholder-car.jpg', 'public/images/placeholder-tour.jpg'];

console.log('🚀 Memulai...');

folders.forEach(f => {
const d = path.join(__dirname, f);
if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

dummyFiles.forEach(f => {
const p = path.join(__dirname, f);
if (!fs.existsSync(p)) fs.writeFileSync(p, '');
});

console.log('🎉 Selesai!');