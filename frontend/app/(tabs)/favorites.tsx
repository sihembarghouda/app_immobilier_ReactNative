import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
  
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useApp } from '../../contexts/AppContext';
import { SAMPLE_PROPERTIES } from '../../utils/constants';

export default function FavoritesScreen() {
  const router = useRouter();
  const { user, favorites } = useApp();

  // Redirect if not a buyer
  if (user?.type !== 'buyer') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
        <View style={styles.restrictedContainer}>
          <FontAwesome name="heart-o" size={80} color="#D1D5DB" />
          <Text style={styles.restrictedTitle}>Fonction réservée</Text>
          <Text style={styles.restrictedText}>
            Seuls les acheteurs peuvent sauvegarder des favoris.
          </Text>
          <TouchableOpacity
            style={styles.createAccountButton}
            onPress={() => router.push('/userType' as any)}
          >
            <Text style={styles.createAccountButtonText}>
              Créer un compte acheteur
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const favoriteProperties = SAMPLE_PROPERTIES.filter(p =>
    favorites.includes(p.id)
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mes Favoris</Text>
        <Text style={styles.headerSubtitle}>
          {favorites.length} bien{favorites.length > 1 ? 's' : ''} sauvegardé{favorites.length > 1 ? 's' : ''}
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {favoriteProperties.length > 0 ? (
          <View style={styles.propertiesList}>
            {favoriteProperties.map(property => (
              <TouchableOpacity
                key={property.id}
                style={styles.propertyCard}
                onPress={() => router.push({
                  pathname: '/propertyDetail',
                  params: { id: property.id }
                } as any)}
              >
                <Image source={{ uri: property.image }} style={styles.propertyImage} />
                <View style={styles.propertyBadge}>
                  <Text style={styles.propertyBadgeText}>{property.transaction}</Text>
                </View>
                
                <View style={styles.propertyInfo}>
                  <Text style={styles.propertyTitle} numberOfLines={2}>
                    {property.title}
                  </Text>
                  <View style={styles.propertyLocation}>
                    <FontAwesome name="map-marker" size={14} color="#6B7280" />
                    <Text style={styles.propertyLocationText} numberOfLines={1}>
                      {property.location}
                    </Text>
                  </View>
                  <View style={styles.propertyFeatures}>
                    <View style={styles.feature}>
                      <FontAwesome name="bed" size={14} color="#6B7280" />
                      <Text style={styles.featureText}>{property.bedrooms}</Text>
                    </View>
                    <View style={styles.feature}>
                      <FontAwesome name="bath" size={14} color="#6B7280" />
                      <Text style={styles.featureText}>{property.bathrooms}</Text>
                    </View>
                    <View style={styles.feature}>
                      <FontAwesome name="arrows-alt" size={14} color="#6B7280" />
                      <Text style={styles.featureText}>{property.area}m²</Text>
                    </View>
                  </View>
                  <Text style={styles.propertyPrice}>
                    {property.price.toLocaleString()} TND
                    {property.transaction === 'Location' && '/mois'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <FontAwesome name="heart-o" size={80} color="#D1D5DB" />
            <Text style={styles.emptyStateTitle}>Aucun favori</Text>
            <Text style={styles.emptyStateText}>
              Commencez à ajouter des biens à vos favoris
            </Text>
            <TouchableOpacity
              style={styles.browseButton}
              onPress={() => router.push('/(tabs)' as any)}
            >
              <Text style={styles.browseButtonText}>Parcourir les annonces</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    backgroundColor: '#FFF',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  content: {
    flex: 1,
  },
  propertiesList: {
    padding: 20,
  },
  propertyCard: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  propertyImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#E5E7EB',
  },
  propertyBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#3B82F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  propertyBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  propertyInfo: {
    padding: 15,
  },
  propertyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  propertyLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 4,
  },
  propertyLocationText: {
    flex: 1,
    fontSize: 14,
    color: '#6B7280',
  },
  propertyFeatures: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 12,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featureText: {
    fontSize: 14,
    color: '#6B7280',
  },
  propertyPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
  },
  browseButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  browseButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  restrictedContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  restrictedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 20,
    marginBottom: 8,
  },
  restrictedText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
  },
  createAccountButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  createAccountButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});