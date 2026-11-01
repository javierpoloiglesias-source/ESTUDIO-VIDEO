// Genera index.html (un único archivo autónomo) a partir de src/app.html
// incrustando la librería mp4-muxer. Uso: npm install && npm run build
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'src/app.html'), 'utf8');
const mux = fs.readFileSync(path.join(__dirname, 'node_modules/mp4-muxer/build/mp4-muxer.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
fs.writeFileSync(path.join(__dirname, 'index.html'), src.replace('/*MP4MUXER*/', () => '/* mp4-muxer 5.2.2 (MIT) */\n' + mux));
console.log('index.html generado');
