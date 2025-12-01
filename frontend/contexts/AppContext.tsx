import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  type: 'visitor' | 'buyer' | 'seller';
  name: string;
  email: string;
  phone?: string;
}

interface Language {
  code: string;
  name: string;
  flag: string;
}

interface Country {
  code: string;
  name: string;
  flag: string;
}

interface AppContextType {
  user: User | null;
  language: Language | null;
  country: Country | null;
  favorites: number[];
  loading: boolean;
  login: (userData: User) => Promise<void>;
  logout: () => Promise<void>;
  setLanguage: (lang: Language) => Promise<void>;
  setCountry: (country: Country) => Promise<void>;
  addFavorite: (propertyId: number) => Promise<void>;
  removeFavorite: (propertyId: number) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguageState] = useState<Language | null>(null);
  const [country, setCountryState] = useState<Country | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredData();
  }, []);

  const loadStoredData = async () => {
    try {
      const [storedUser, storedLanguage, storedCountry, storedFavorites] = await Promise.all([
        AsyncStorage.getItem('user'),
        AsyncStorage.getItem('language'),
        AsyncStorage.getItem('country'),
        AsyncStorage.getItem('favorites'),
      ]);

      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedLanguage) setLanguageState(JSON.parse(storedLanguage));
      if (storedCountry) setCountryState(JSON.parse(storedCountry));
      if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
    } catch (error) {
      console.error('Error loading stored data:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (userData: User) => {
    try {
      setUser(userData);
      await AsyncStorage.setItem('user', JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const logout = async () => {
    try {
      console.log('Début de la déconnexion...');
      setUser(null);
      setFavorites([]);
      await AsyncStorage.multiRemove(['user', 'favorites']);
      console.log('Déconnexion réussie - user:', null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const setLanguage = async (lang: Language) => {
    try {
      setLanguageState(lang);
      await AsyncStorage.setItem('language', JSON.stringify(lang));
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  const setCountry = async (countryData: Country) => {
    try {
      setCountryState(countryData);
      await AsyncStorage.setItem('country', JSON.stringify(countryData));
    } catch (error) {
      console.error('Error saving country:', error);
    }
  };

  const addFavorite = async (propertyId: number) => {
    try {
      if (user?.type !== 'buyer') {
        throw new Error('Only buyers can add favorites');
      }
      const newFavorites = [...favorites, propertyId];
      setFavorites(newFavorites);
      await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Error adding favorite:', error);
      throw error;
    }
  };

  const removeFavorite = async (propertyId: number) => {
    try {
      const newFavorites = favorites.filter(id => id !== propertyId);
      setFavorites(newFavorites);
      await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        language,
        country,
        favorites,
        loading,
        login,
        logout,
        setLanguage,
        setCountry,
        addFavorite,
        removeFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

export const useAppContext = useApp;