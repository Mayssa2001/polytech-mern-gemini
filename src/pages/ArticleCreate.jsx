import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleGenererIA = async () => {
    if (!titre.trim()) {
      return setErreur("Saisissez d'abord un titre.");
    }
    try {
      setErreur('');
      setLoadingAI(true);
      // L'intercepteur Axios (Séance 8) ajoute automatiquement Authorization: Bearer <token> !
      const res = await api.post('/ai/draft', { titre });
      setContenu(res.data.brouillon);
    } catch (err) {
      setErreur(err.response?.data?.message || 'Erreur assistant Gemini.');
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre.trim() || !contenu.trim()) return;

    // 1. Envoi au serveur Express via POST
    await api.post('/articles', { titre, categorie, contenu });

    // 2. Redirection vers la liste des articles
    navigate('/articles');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '500px' }}>
      <h2>Publier un Nouvel Article (Assistant Gemini + JWT)</h2>

      {erreur && <p style={{ color: '#dc2626', margin: 0 }}>{erreur}</p>}

      <input
        type="text"
        placeholder="Titre de l'article"
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        required
      />

      <div style={{ display: 'flex', gap: '8px' }}>
        <select value={categorie} onChange={(e) => setCategorie(e.target.value)} style={{ flex: 1 }}>
          <option value="Architecture">Architecture</option>
          <option value="Cybersecurite">Cybersecurite</option>
          <option value="Front-End">Front-End</option>
          <option value="Back-End">Back-End</option>
        </select>

        <button
          type="button"
          onClick={handleGenererIA}
          disabled={loadingAI}
          style={{
            backgroundColor: '#7c3aed',
            color: 'white',
            border: 'none',
            padding: '8px 14px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          {loadingAI ? 'Génération Gemini...' : 'Générer brouillon (Gemini)'}
        </button>
      </div>

      <textarea
        placeholder="Contenu de l'article..."
        rows="6"
        value={contenu}
        onChange={(e) => setContenu(e.target.value)}
        required
      />

      <button type="submit" className="btn-primary">Enregistrer & Publier</button>
    </form>
  );
}