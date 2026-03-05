import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Users, Calendar } from 'lucide-react';
import './Artists.css';


const Artists = () => {
  const artists = [
    // Rap
    {
      id: 1,
      name: 'Drake',
      genre: 'Rap',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Drake is a Canadian rapper, singer, and songwriter known for his chart-topping hits and genre-blending style.',
      monthlyListeners: '60M',
      upcomingShows: 12,
      albums: 7
    },
    {
      id: 2,
      name: 'J. Cole',
      genre: 'Rap',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'J. Cole is an American rapper and producer celebrated for his introspective lyrics and chart-topping albums.',
      monthlyListeners: '20M',
      upcomingShows: 8,
      albums: 6
    },
    {
      id: 15,
      name: 'Kendrick Lamar',
      genre: 'Rap',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Kendrick Lamar is an American rapper and songwriter known for his introspective lyrics, complex wordplay, and socially conscious themes.',
      monthlyListeners: '35M',
      upcomingShows: 10,
      albums: 5
    },
    {
      id: 16,
      name: 'Travis Scott',
      genre: 'Rap',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Travis Scott is an American rapper and producer known for his energetic performances and genre-blending music.',
      monthlyListeners: '40M',
      upcomingShows: 14,
      albums: 4
    },
    // Indie Rock
    {
      id: 3,
      name: 'Arctic Monkeys',
      genre: 'Indie Rock',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Arctic Monkeys are an English indie rock band known for their sharp lyrics and energetic performances.',
      monthlyListeners: '20M',
      upcomingShows: 12,
      albums: 6
    },
    {
      id: 4,
      name: 'Tame Impala',
      genre: 'Indie Rock',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Tame Impala is the psychedelic music project of Australian multi-instrumentalist Kevin Parker.',
      monthlyListeners: '15M',
      upcomingShows: 9,
      albums: 4
    },
    {
      id: 17,
      name: 'The White Stripes',
      genre: 'Indie Rock',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'The White Stripes were an American rock duo known for their minimalist garage rock sound and distinctive red, white, and black aesthetic.',
      monthlyListeners: '12M',
      upcomingShows: 0,
      albums: 6
    },
    {
      id: 18,
      name: 'Beach House',
      genre: 'Indie Rock',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Beach House is an American dream pop duo known for their ethereal soundscapes, reverb-drenched vocals, and atmospheric instrumentals.',
      monthlyListeners: '8M',
      upcomingShows: 9,
      albums: 8
    },
    // Pop
    {
      id: 5,
      name: 'One Direction',
      genre: 'Pop',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'One Direction was a British-Irish boy band that became one of the biggest pop acts in the world, known for their catchy pop songs and massive global following.',
      monthlyListeners: '45M',
      upcomingShows: 0,
      albums: 5
    },
    {
      id: 6,
      name: 'Dua Lipa',
      genre: 'Pop',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Dua Lipa is a British pop star recognized for her dance-pop anthems and powerful vocals.',
      monthlyListeners: '65M',
      upcomingShows: 15,
      albums: 2
    },
    {
      id: 19,
      name: 'Coldplay',
      genre: 'Pop',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Coldplay is a British rock band known for their anthemic pop-rock songs, emotional ballads, and spectacular live performances.',
      monthlyListeners: '55M',
      upcomingShows: 25,
      albums: 9
    },
    {
      id: 20,
      name: 'Ed Sheeran',
      genre: 'Pop',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Ed Sheeran is a British singer-songwriter known for his melodic pop songs and heartfelt lyrics.',
      monthlyListeners: '75M',
      upcomingShows: 22,
      albums: 5
    },
    // Electronic
    {
      id: 7,
      name: 'Daft Punk',
      genre: 'Electronic',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Daft Punk was a French electronic music duo known for their innovative house music, iconic robot helmets, and influential electronic sound.',
      monthlyListeners: '20M',
      upcomingShows: 0,
      albums: 4
    },
    {
      id: 8,
      name: 'David Guetta',
      genre: 'Electronic',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'David Guetta is a French DJ and producer known for his chart-topping electronic dance music and collaborations with pop artists.',
      monthlyListeners: '60M',
      upcomingShows: 20,
      albums: 7
    },
    {
      id: 21,
      name: 'Calvin Harris',
      genre: 'Electronic',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Calvin Harris is a Scottish DJ and producer known for his chart-topping electronic dance music hits.',
      monthlyListeners: '50M',
      upcomingShows: 16,
      albums: 5
    },
    {
      id: 22,
      name: 'Martin Garrix',
      genre: 'Electronic',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Martin Garrix is a Dutch DJ and producer known for his progressive house and big room house tracks, becoming one of the youngest DJs to achieve global success.',
      monthlyListeners: '25M',
      upcomingShows: 18,
      albums: 3
    },
    // Rock
    {
      id: 9,
      name: 'Led Zeppelin',
      genre: 'Rock',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Led Zeppelin is an English rock band formed in 1968, widely considered one of the most influential and successful rock bands in history.',
      monthlyListeners: '25M',
      upcomingShows: 0,
      albums: 8
    },
    {
      id: 10,
      name: 'Pink Floyd',
      genre: 'Rock',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Pink Floyd is an English rock band known for their progressive and psychedelic music, concept albums, and elaborate live shows.',
      monthlyListeners: '30M',
      upcomingShows: 0,
      albums: 15
    },
    {
      id: 23,
      name: 'Rammstein',
      genre: 'Rock',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Rammstein is a German industrial metal band known for their pyrotechnic live performances and powerful, theatrical music.',
      monthlyListeners: '15M',
      upcomingShows: 18,
      albums: 8
    },
    {
      id: 24,
      name: 'Creed',
      genre: 'Rock',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Creed is an American rock band known for their post-grunge sound, powerful vocals, and chart-topping hits in the late 1990s and early 2000s.',
      monthlyListeners: '8M',
      upcomingShows: 12,
      albums: 4
    },
    // Country
    {
      id: 12,
      name: 'The Eagles',
      genre: 'Country',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'The Eagles are an American rock band known for their country-rock sound, harmonious vocals, and iconic hits like "Hotel California".',
      monthlyListeners: '18M',
      upcomingShows: 8,
      albums: 7
    },
    {
      id: 11,
      name: 'Bob Dylan',
      genre: 'Country',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Bob Dylan is an American singer-songwriter, widely regarded as one of the greatest songwriters of all time, known for his folk and country-influenced music.',
      monthlyListeners: '12M',
      upcomingShows: 5,
      albums: 39
    },
    {
      id: 26,
      name: 'Johnny Cash',
      genre: 'Country',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Johnny Cash was an American singer-songwriter known as "The Man in Black", one of the most influential country music artists of all time.',
      monthlyListeners: '15M',
      upcomingShows: 0,
      albums: 96
    },
    {
      id: 25,
      name: 'Alabama',
      genre: 'Country',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Alabama is an American country music band known for their Southern rock-influenced country sound and numerous chart-topping hits.',
      monthlyListeners: '5M',
      upcomingShows: 6,
      albums: 20
    },
    // Jazz
    {
      id: 13,
      name: 'Miles Davis',
      genre: 'Jazz',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Miles Davis was an American jazz trumpeter, bandleader, and composer, a major influence in jazz history.',
      monthlyListeners: '2M',
      upcomingShows: 0,
      albums: 50
    },
    {
      id: 14,
      name: 'John Coltrane',
      genre: 'Jazz',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'John Coltrane was an American jazz saxophonist and composer, renowned for his pioneering work in jazz.',
      monthlyListeners: '1.5M',
      upcomingShows: 0,
      albums: 45
    },
    {
      id: 27,
      name: 'Thelonious Monk',
      genre: 'Jazz',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Thelonious Monk was an American jazz pianist and composer, one of the most influential figures in the history of jazz.',
      monthlyListeners: '1.2M',
      upcomingShows: 0,
      albums: 30
    },
    {
      id: 28,
      name: 'Duke Ellington',
      genre: 'Jazz',
      image: 'https:images.pexels.com/photos/1047540/pexels-photo-1047540.jpeg?auto=compress&cs=tinysrgb&w=400', // Dummy image
      bio: 'Duke Ellington was an American jazz pianist, composer, and bandleader, a pivotal figure in the history of jazz.',
      monthlyListeners: '2.5M',
      upcomingShows: 0,
      albums: 100
    }
  ];

  const genres = ['All', 'Rap', 'Indie Rock', 'Pop', 'Electronic', 'Rock', 'Country', 'Jazz'];
  const [selectedGenre, setSelectedGenre] = React.useState('All');

  const filteredArtists = selectedGenre === 'All' 
    ? artists 
    : artists.filter(artist => artist.genre === selectedGenre);

  return (
    <div className="artists-page">
      <div className="container">
        <div className="artists-header">
          <h1 className="page-title">Our Artists</h1>
        </div>

        <div className="genre-filter">
          {genres.map(genre => (
            <button
              key={genre}
              className={`filter-btn ${selectedGenre === genre ? 'filter-btn-active' : ''}`}
              onClick={() => setSelectedGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="artists-grid">
          {filteredArtists.map(artist => (
            <div key={artist.id} className="artist-card">
              <div className="artist-image">
                <img src={artist.image} alt={artist.name} />
                <div className="artist-overlay">
                  <Link to={`/artists/${artist.id}`} className="btn btn-primary">
                    View Profile
                  </Link>
                </div>
              </div>
              <div className="artist-content">
                <div className="artist-header">
                  <h3 className="artist-name">{artist.name}</h3>
                  <p className="artist-genre">{artist.genre}</p>
                </div>
                <p className="artist-bio">{artist.bio}</p>
                <div className="artist-stats">
                  <div className="stat">
                    <Users className="stat-icon" />
                    <span>{artist.monthlyListeners}</span>
                  </div>
                  <div className="stat">
                    <Calendar className="stat-icon" />
                    <span>{artist.upcomingShows} Shows</span>
                  </div>
                  <div className="stat">
                    <Play className="stat-icon" />
                    <span>{artist.albums} Albums</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Artists;