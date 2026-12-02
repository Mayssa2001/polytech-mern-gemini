import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // --- DÉFI 2 : État pour le filtre ---
  const [categorieActive, setCategorieActive] = useState('Tous');

  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);
        const res = await api.get('/articles');
        setArticles(res.data);
      } catch (err) {
        setError('Unable to reach the Express server (port 5000).');
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  if (loading) return <p>Loading articles from Express...</p>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  // --- DÉFI 2 : Filtrage en mémoire ---
  const categories = ['Tous', 'Architecture', 'Front-End', 'Back-End'];
  const articlesFiltres = categorieActive === 'Tous'
    ? articles
    : articles.filter((a) => a.categorie === categorieActive);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        {/* Correction ici : articlesFiltres.length */}
        <h2>Article Catalog ({articlesFiltres.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ New Article</Link>
      </div>

      {/* --- DÉFI 2 : Boutons de filtre --- */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategorieActive(cat)}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid #1e3a8a',
              backgroundColor: categorieActive === cat ? '#1e3a8a' : 'white',
              color: categorieActive === cat ? 'white' : '#1e3a8a',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {/* Correction ici : articlesFiltres.map au lieu de articles.map */}
        {articlesFiltres.map((article) => (
          <div key={article.id} className="card">
            <span className="badge">{article.categorie}</span>
            <h3>{article.titre}</h3>
            <p>{article.contenu}</p>
            <Link to={`/articles/${article.id}`}>Read detail →</Link>
          </div>
        ))}
      </div>
    </div>
  );
}