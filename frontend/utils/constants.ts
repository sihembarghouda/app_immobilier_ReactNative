export const LANGUAGES = [
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇹🇳' },
  { code: 'en', name: 'English', flag: '🇬🇧' }
];

export const COUNTRIES = [
  { code: 'TN', name: 'Tunisie', flag: '🇹🇳' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'MA', name: 'Maroc', flag: '🇲🇦' },
  { code: 'DZ', name: 'Algérie', flag: '🇩🇿' }
];

export const USER_TYPES = [
  { 
    type: 'visitor', 
    title: 'Visiteur', 
    description: 'Parcourir les annonces sans compte',
    icon: '👁️'
  },
  { 
    type: 'buyer', 
    title: 'Acheteur', 
    description: 'Sauvegarder vos favoris et contacter les vendeurs',
    icon: '🏠'
  },
  { 
    type: 'seller', 
    title: 'Vendeur', 
    description: 'Publier et gérer vos annonces',
    icon: '💼'
  }
];

export const PROPERTY_TYPES = [
  'Appartement',
  'Maison',
  'Studio',
  'Villa',
  'Terrain',
];

export const TRANSACTION_TYPES = ['Vente', 'Location'];

export const SAMPLE_PROPERTIES = [
  {
    id: 1,
    title: 'Appartement moderne avec vue mer',
    type: 'Appartement',
    transaction: 'Vente',
    price: 450000,
    location: 'La Marsa, Tunis',
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
    description: 'Magnifique appartement avec finitions haut de gamme, proche de toutes commodités.',
    featured: true,
    agent: {
      name: 'Ahmed Ben Ali',
      phone: '+216 20 123 456',
      email: 'ahmed@immo.tn'
    }
  },
  {
    id: 2,
    title: 'Villa spacieuse avec jardin',
    type: 'Villa',
    transaction: 'Vente',
    price: 850000,
    location: 'Gammarth, Tunis',
    bedrooms: 5,
    bathrooms: 3,
    area: 280,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
    description: 'Villa luxueuse dans un quartier calme avec piscine et grand jardin.',
    featured: true,
    agent: {
      name: 'Fatima Trabelsi',
      phone: '+216 22 234 567',
      email: 'fatima@immo.tn'
    }
  },
  {
    id: 3,
    title: 'Studio meublé centre ville',
    type: 'Studio',
    transaction: 'Location',
    price: 800,
    location: 'Centre Ville, Tunis',
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    description: 'Studio bien équipé, proche des transports et commerces.',
    featured: false,
    agent: {
      name: 'Mohamed Gharbi',
      phone: '+216 98 345 678',
      email: 'mohamed@immo.tn'
    }
  },
];

export const API_BASE_URL = 'http://localhost:3000/api';

export const COLORS = {
  primary: '#3B82F6',
  secondary: '#1E40AF',
  success: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  white: '#FFFFFF',
  gray: '#6B7280',
  dark: '#1F2937',
  light: '#F3F4F6',
};