import React, { useState } from 'react';
import { ShoppingBag, Filter, Search, Disc } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Vinyl.css';


const Vinyl = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  const genres = ['All', 'Hip Hop', 'Indie Rock', 'Dream Pop', 'Electronic', 'Rock', 'country'];

  const vinylRecords = [
    {
      id: 1,
      title: 'Physical Graffiti (50th Anniversary)',
      artist: 'Led Zeppelin',
      price: 49.99,
      genre: 'Classic Rock',
      year: 1975,
      color: '180g Black',
      limited: true,
      stock: 80,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Led Zeppelin – Physical Graffiti 50th Anniversary edition on 180g vinyl.'
    },
    {
      id: 2,
      title: 'Led Zeppelin IV',
      artist: 'Led Zeppelin',
      price: 39.99,
      genre: 'Classic Rock',
      year: 1971,
      color: 'Classic Black',
      limited: false,
      stock: 140,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Remastered pressing of Led Zeppelin IV featuring iconic tracks.'
    },
    {
      id: 3,
      title: 'UTOPIA',
      artist: 'Travis Scott',
      price: 34.99,
      genre: 'Hip Hop',
      year: 2023,
      color: 'Translucent Violet',
      limited: true,
      stock: 90,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Travis Scott – UTOPIA limited edition vinyl pressing.'
    },
    {
      id: 4,
      title: 'Hotel California',
      artist: 'Eagles',
      price: 29.99,
      genre: 'Classic Rock',
      year: 1976,
      color: 'Classic Black',
      limited: false,
      stock: 120,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'The Eagles – Hotel California pressed on high-quality vinyl.'
    },
    {
      id: 5,
      title: 'Hell Freezes Over',
      artist: 'Eagles',
      price: 31.99,
      genre: 'Classic Rock',
      year: 1994,
      color: 'Gatefold Black',
      limited: false,
      stock: 70,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Live acoustic album Hell Freezes Over on deluxe vinyl.'
    },
    {
      id: 6,
      title: 'Cosmic Winds',
      artist: 'Solar Winds',
      price: 36.99,
      genre: 'Ambient',
      year: 2024,
      color: 'Galaxy Splatter',
      limited: true,
      stock: 75,
      image: 'https://images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      description: 'Exclusive galaxy splatter vinyl - each record is unique'
    }
    ,
    {
      id: 7,
      title: 'Thriller',
      artist: 'Michael Jackson',
      price: 24.99,
      genre: 'Pop',
      year: 1982,
      color: 'Classic Black',
      limited: false,
      stock: 120,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: "Michael Jackson's landmark pop album on vinyl."
    },
    {
      id: 8,
      title: 'Blizzard of Ozz',
      artist: 'Ozzy Osbourne',
      price: 22.99,
      genre: 'Rock',
      year: 1980,
      color: 'Classic Black',
      limited: false,
      stock: 90,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Ozzy Osbourne\'s debut solo album on vinyl.'
    },
    {
      id: 9,
      title: 'The Dark Side of the Moon',
      artist: 'Pink Floyd',
      price: 29.99,
      genre: 'Progressive Rock',
      year: 1973,
      color: 'Classic Black',
      limited: false,
      stock: 80,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Pink Floyd\'s classic, remastered on 180g vinyl.'
    },
    {
      id: 10,
      title: 'The Wall',
      artist: 'Pink Floyd',
      price: 34.99,
      genre: 'Progressive Rock',
      year: 1979,
      color: 'Double Gatefold Black',
      limited: false,
      stock: 60,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'The Wall on deluxe double LP vinyl.'
    },
    {
      id: 11,
      title: 'Highway 61 Revisited',
      artist: 'Bob Dylan',
      price: 21.99,
      genre: 'Folk Rock',
      year: 1965,
      color: 'Classic Black',
      limited: false,
      stock: 70,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Bob Dylan\'s seminal album pressed on vinyl.'
    },
    {
      id: 12,
      title: 'DAMN.',
      artist: 'Kendrick Lamar',
      price: 27.99,
      genre: 'Hip Hop',
      year: 2017,
      color: 'Blood Red',
      limited: true,
      stock: 40,
      image: 'https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Kendrick Lamar\'s Pulitzer-winning album on limited red vinyl.'
    }
  ];

  const filteredRecords = vinylRecords.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'All' || record.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const handleAddToCart = async (record) => {
    if (!user) {
      alert('Please log in to add vinyl to cart');
      return;
    }
    
    const result = await addToCart(record.id, 1);
    if (result && result.success) {
      alert('Vinyl added to cart!');
    } else if (result && result.error) {
      alert(result.error);
    }
  };

  return (
    <div className="vinyl-page">
      <div className="container">
        <div className="vinyl-header">
          <h1 className="page-title">
            <Disc className="title-icon" />
            Vinyl Collection
          </h1>
        </div>

        <div className="vinyl-filters">
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search vinyl records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="genre-filter">
            <Filter size={16} />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="filter-select"
            >
              {genres.map(genre => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="vinyl-grid">
          {filteredRecords.map(record => (
            <div key={record.id} className="vinyl-card">
              <div className="vinyl-image">
                <img src={record.image} alt={`${record.title} vinyl`} />
                {record.limited && (
                  <div className="limited-badge">Limited Edition</div>
                )}
                <div className="vinyl-overlay">
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(record)}
                    disabled={record.stock === 0}
                  >
                    <ShoppingBag size={16} />
                    {record.stock === 0 ? 'Sold Out' : 'Add to Cart'}
                  </button>
                </div>
              </div>
              
              <div className="vinyl-info">
                <div className="vinyl-artist">{record.artist}</div>
                <h3 className="vinyl-title">{record.title}</h3>
                <div className="vinyl-details">
                  <span className="vinyl-year">{record.year}</span>
                  <span className="vinyl-genre">{record.genre}</span>
                </div>
                <div className="vinyl-specs">
                  <div className="vinyl-color">{record.color} Vinyl</div>
                  <div className="vinyl-stock">
                    {record.stock > 0 ? `${record.stock} left` : 'Sold Out'}
                  </div>
                </div>
                <p className="vinyl-description">{record.description}</p>
                <div className="vinyl-price">${record.price}</div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecords.length === 0 && (
          <div className="no-results">
            <Disc size={48} />
            <h3>No vinyl records found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vinyl;