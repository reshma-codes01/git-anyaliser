import { useState } from 'react';
import { useFavorites } from './contexts/FavoritesContext.jsx';
// 1. Theme hook ko yahan import karna hai
import { useTheme } from './contexts/ThemeContext.jsx';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { favorites, addFavorite, removeFavorite } = useFavorites();
  
  // 2. Theme hook ko yahan use karna hai
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = async (e) => {
    // ... (Aapka fetch logic jaisa tha waisa hi rahega)
    e.preventDefault();
    if (!username) {
      setError('Please enter a username.');
      return;
    }
    setLoading(true);
    setUserData(null);
    setError(null);
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        throw new Error('User not found!');
      }
      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      
      {/* 3. Yahan par <h1> ko ek 'header' div mein daalna hai aur button add karna hai */}
      <div className="header">
        <h1><b>GitHub Analyzer...!</b></h1>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
      
      {/* Baaqi saara code waisa hi rahega */}
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {/* Result Display Area */}
      <div className="results">
        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        
        {userData && (
          <div className="user-card">
            <img src={userData.avatar_url} alt="User Avatar" />
            <h2>
              {userData.name || userData.login} 
              <span>(@{userData.login})</span>
            </h2>
            <p className="bio">{userData.bio || 'This user has no bio.'}</p>
            
            <ul className="stats">
              <li>
                <strong>{userData.followers}</strong>
                Followers
              </li>
              <li>
                <strong>{userData.following}</strong>
                Following
              </li>
              <li>
                <strong>{userData.public_repos}</strong>
                Repos
              </li>
            </ul>

            <div className="card-actions">
              <a 
                href={userData.html_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="action-button profile-link"
              >
                View Profile
              </a>
              <button 
                onClick={() => addFavorite(userData)} 
                className="action-button fav-button"
              >
                Add to Favorites ⭐
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Favorites List Dikhana */}
      {favorites.length > 0 && (
        <div className="favorites-section">
          <h2>Your Favorites</h2>
          <div className="favorites-grid">
            {favorites.map((user) => (
              <div key={user.id} className="favorite-card">
                <img src={user.avatar_url} alt={`${user.login} avatar`} />
                <p>{user.login}</p>
                <button 
                  onClick={() => removeFavorite(user.login)} 
                  className="remove-button"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;