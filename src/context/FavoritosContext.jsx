import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const FavoritosContext = createContext();

export function FavoritosProvider({ children }) {
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [favoritos, setFavoritos] = useState([]);

  const claveStorage = usuario && !usuario.esAdmin
    ? `nutrivida_favoritos_${usuario.username}`
    : null;

  useEffect(() => {
    if (!claveStorage) {
      setFavoritos([]);
      return;
    }
    try {
      const guardado = localStorage.getItem(claveStorage);
      setFavoritos(guardado ? JSON.parse(guardado) : []);
    } catch {
      setFavoritos([]);
    }
  }, [claveStorage]);

  const esFavorito = (id) => Boolean(claveStorage) && favoritos.includes(id);

  const toggleFavorito = (id) => {
    if (!usuario) {
      alert('Debes iniciar sesión como cliente para guardar favoritos.');
      navigate('/login');
      return;
    }
    if (usuario.esAdmin) {
      alert('Solo las cuentas de cliente pueden guardar favoritos.');
      return;
    }

    setFavoritos((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      localStorage.setItem(claveStorage, JSON.stringify(next));
      return next;
    });
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, esFavorito, toggleFavorito }}>
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  return useContext(FavoritosContext);
}
