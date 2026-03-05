import React, { useState } from 'react';
import { ShoppingBag, Filter, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Merch.css';


const Merch = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'T-Shirts', 'Hoodies', 'Accessories', 'Posters'];

  const merchItems = [
    {
      id: 1,
      name: 'Led Zeppelin Hoodie',
      price: 64.99,
      category: 'Hoodies',
      artist: 'Led Zeppelin',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Official Led Zeppelin classic logo hoodie'
    },
    {
      id: 2,
      name: 'Led Zeppelin T-Shirt',
      price: 29.99,
      category: 'T-Shirts',
      artist: 'Led Zeppelin',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      description: 'Iconic Led Zeppelin band tee'
    },
    {
      id: 3,
      name: 'Ozzy Osbourne T-Shirt',
      price: 34.99,
      category: 'T-Shirts',
      artist: 'Ozzy Osbourne',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      description: 'Official Ozzy Osbourne "Prince of Darkness" tee'
    },
    {
      id: 4,
      name: 'Ozzy Osbourne Boots',
      price: 129.99,
      category: 'Accessories',
      artist: 'Ozzy Osbourne',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      description: 'Heavy-duty leather boots inspired by Ozzy'
    },
    {
      id: 5,
      name: 'Rammstein T-Shirt',
      price: 39.99,
      category: 'T-Shirts',
      artist: 'Rammstein',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      description: 'Rammstein industrial-style band logo tee'
    },
    {
      id: 6,
      name: 'Travis Scott Astroworld Hoodie',
      price: 79.99,
      category: 'Hoodies',
      artist: 'Travis Scott',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      description: 'Limited edition Astroworld tour hoodie'
    }
  ];

  const filteredItems = merchItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = async (item) => {
    if (!user) {
      alert('Please log in to add items to cart');
      return;
    }
    
    const result = await addToCart(item.id, 1);
    if (result && result.success) {
      alert('Item added to cart!');
    } else if (result && result.error) {
      alert(result.error);
    }
  };

  return (
    <div className="merch-page">
      <div className="container">
        <div className="merch-header">
          <h1 className="page-title">Merchandise</h1>
        </div>

        <div className="merch-filters">
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search merchandise..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="category-filter">
            <Filter size={16} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="merch-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="merch-card">
              <div className="merch-image">
                <img src={item.image} alt={item.name} />
                <div className="merch-overlay">
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(item)}
                  >
                    <ShoppingBag size={16} />
                    Add to Cart
                  </button>
                </div>
              </div>
              
              <div className="merch-info">
                <div className="merch-artist">{item.artist}</div>
                <h3 className="merch-name">{item.name}</h3>
                <p className="merch-description">{item.description}</p>
                <div className="merch-price">${item.price}</div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="no-results">
            <h3>No merchandise found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Merch;