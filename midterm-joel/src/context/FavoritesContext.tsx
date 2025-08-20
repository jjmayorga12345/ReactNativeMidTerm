import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { STORAGE_KEY } from '../utils/storage';
import { Product } from '../navigation/types';

type Ctx = {
  favorites: Product[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (p: Product) => Promise<void>;
  removeById: (id: number) => Promise<void>;
  reload: () => Promise<void>;
};

const FavoritesContext = createContext<Ctx>({
  favorites: [],
  isFavorite: () => false,
  toggleFavorite: async () => {},
  removeById: async () => {},
  reload: async () => {},
});

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Product[]>([]);

  const load = useCallback(async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    setFavorites(raw ? JSON.parse(raw) : []);
  }, []);

  useEffect(() => { load(); }, [load]);

  const save = async (arr: Product[]) => {
    setFavorites(arr);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
  };

  const isFavorite = (id: number) => favorites.some(f => f.id === id);

  const toggleFavorite = async (p: Product) => {
    const exists = isFavorite(p.id);
    const next = exists ? favorites.filter(f => f.id !== p.id) : [p, ...favorites];
    await save(next);
  };

  const removeById = async (id: number) => {
    const next = favorites.filter(f => f.id !== id);
    await save(next);
  };

  const reload = async () => load();

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, removeById, reload }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
