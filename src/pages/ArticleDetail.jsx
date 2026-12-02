import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } finally {
        setLoading(false);
      }
    }

    fetchOne();
  }, [id]);

  // DÉFI 1 : Fonction de suppression
  const handleDelete = async () => {
    await api.delete(`/articles/${id}`);
    navigate('/articles');
  };

  // Synthèse Gemini en 3 points clés
  const handleResumer = async () => {
    try {
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', {
        titre: article.titre,
        contenu: article.contenu,
      });
      setSynthese(res.data);
    } finally {
      setLoadingAI(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!article) return <p>Article not found.</p>;

  return (
    <article style={{ background: 'white', padding: '24px', borderRadius: '12px' }}>
      <span className="badge">{article.categorie}</span>
      <h1>{article.titre}</h1>

      <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '14px', borderRadius: '8px', margin: '16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ color: '#065f46' }}>Synthèse Express par Gemini</strong>
          <button
            type="button"
            onClick={handleResumer}
            disabled={loadingAI}
            style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer' }}
          >
            {loadingAI ? 'Analyse en cours...' : 'Résumer en 3 points clés'}
          </button>
        </div>

        {synthese && (
          <div style={{ marginTop: '10px' }}>
            <p style={{ fontSize: '0.9rem', color: '#047857', margin: '0 0 6px 0' }}>
              Temps de lecture estimé : {synthese.tempsLecture} min
            </p>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              {synthese.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p>{article.contenu}</p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
        <Link to="/articles">← Back to list</Link>
        {user && (
          <button
            onClick={handleDelete}
            style={{ backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}
          >
            Supprimer l'article
          </button>
        )}
      </div>
    </article>
  );
}