import { useEffect, useState } from 'react';
import './App.css';

const API_URL = '/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Réponse invalide');
      setTasks(await res.json());
      setError('');
    } catch {
      setError('Impossible de joindre l’API. Vérifie que le backend est lancé.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: value }),
      });
      if (!res.ok) throw new Error('Réponse invalide');
      setTitle('');
      await loadTasks();
    } catch {
      setError('La tâche n’a pas pu être ajoutée. Réessaie dans un instant.');
    }
  }

  return (
    <main className="page">
      <h1>Mes tâches</h1>

      <form className="ajout" onSubmit={handleSubmit}>
        <label htmlFor="titre" className="sr-only">Nouvelle tâche</label>
        <input
          id="titre"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ex. : réviser Docker"
        />
        <button type="submit">Ajouter la tâche</button>
      </form>

      {error && <p role="alert" className="erreur">{error}</p>}

      {loading ? (
        <p>Chargement…</p>
      ) : tasks.length === 0 ? (
        <p className="vide">Aucune tâche pour l’instant. Écris la première ci-dessus.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>{task.title}</li>
          ))}
        </ul>
      )}
    </main>
  );
}