const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'src/pages/Home.jsx');
let content = fs.readFileSync(file, 'utf8');

// Replace first artist: Jindabaad -> Led Zeppelin
content = content.replace(
  `name: 'Jindabaad',\n      genre: 'Rock',\n      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',\n      description: 'Rock music that takes you to another dimension'`,
  `name: 'Led Zeppelin',\n      genre: 'Classic Rock',\n      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',\n      description: 'Legendary rock band with timeless classics'`
);

// Replace second artist: CHUMBAK -> Iron Maiden
content = content.replace(
  `name: 'CHUMBAK',\n      genre: 'Rock',\n      image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=400',\n      description: 'Raw emotion meets melodic storytelling'`,
  `name: 'Iron Maiden',\n      genre: 'Heavy Metal',\n      image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=400',\n      description: 'Iconic metal band with powerful performances'`
);

// Replace third artist: Space -> Jindabaad
content = content.replace(
  `name: 'Space',\n      genre: 'Indie Rock',\n      image: 'https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=400',\n      description: 'Ethereal sounds that float through consciousness'`,
  `name: 'Jindabaad',\n      genre: 'Rock',\n      image: 'https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=400',\n      description: 'Dynamic rock sound with soul'`
);

fs.writeFileSync(file, content);
console.log('✓ Featured artists updated: Led Zeppelin, Iron Maiden, Jindabaad');
