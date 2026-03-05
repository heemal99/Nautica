const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/pages/Home.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// Replace artists
content = content.replace(
  /const featuredArtists = \[[\s\S]*?\{[\s\S]*?name: 'Jindabaad'[\s\S]*?\},[\s\S]*?\{[\s\S]*?name: 'CHUMBAK'[\s\S]*?\},[\s\S]*?\{[\s\S]*?name: 'Space'[\s\S]*?\}/,
  `const featuredArtists = [
    {
      id: 1,
      name: 'Led Zeppelin',
      genre: 'Classic Rock',
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Legendary rock band with timeless classics'
    },
    {
      id: 2,
      name: 'Iron Maiden',
      genre: 'Heavy Metal',
      image: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Iconic metal band with powerful performances'
    },
    {
      id: 3,
      name: 'Jindabaad',
      genre: 'Rock',
      image: 'https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Dynamic rock sound with soul'
    }
  ]`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('✓ Featured artists updated successfully!');
