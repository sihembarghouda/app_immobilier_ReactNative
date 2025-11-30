import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  RefreshControl,
  StatusBar,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useApp } from '../../contexts/AppContext';
import { SAMPLE_PROPERTIES } from '../../utils/constants';

export default function HomeScreen() {
  const router = useRouter();
  const { user, country, favorites } = useApp();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const PropertyCard = ({ property }: any) => (
    <TouchableOpacity
      style={styles.propertyCard}
      onPress={() => router.push({
        pathname: '/propertyDetail',
        params: { id: property.id }
      } as any)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: property.image }} style={styles.propertyImage} />
      <View style={styles.propertyBadge}>
        <Text style={styles.propertyBadgeText}>{property.transaction}</Text>
      </View>
      
      <View style={styles.propertyInfo}>
        <Text style={styles.propertyTitle} numberOfLines={2}>{property.title}</Text>
        <View style={styles.propertyLocation}>
          <FontAwesome name="map-marker" size={14} color="#6B7280" />
          <Text style={styles.propertyLocationText} numberOfLines={1}>{property.location}</Text>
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
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3B82F6" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>
              {user ? `Bonjour ${user.name} 👋` : 'Bienvenue 👋'}
            </Text>
            <Text style={styles.location}>
              {country?.flag} {country?.name || 'Tunisie'}
            </Text>
          </View>
          {!user && (
            <TouchableOpacity
              style={styles.signupButton}
              onPress={() => router.push('/userType' as any)}
            >
              <Text style={styles.signupButtonText}>S&apos;inscrire</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Search Bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push('/(tabs)/search' as any)}
          activeOpacity={0.7}
        >
          <FontAwesome name="search" size={20} color="#9CA3AF" />
          <Text style={styles.searchPlaceholder}>Rechercher une ville, quartier...</Text>
          <FontAwesome name="sliders" size={20} color="#3B82F6" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Stats */}
        {user && (
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{SAMPLE_PROPERTIES.length}</Text>
              <Text style={styles.statLabel}>Biens</Text>
            </View>
            {user.type === 'buyer' && (
              <View style={styles.statCard}>
                <Text style={[styles.statNumber, { color: '#10B981' }]}>
                  {favorites.length}
                </Text>
                <Text style={styles.statLabel}>Favoris</Text>
              </View>
            )}
            {user.type === 'seller' && (
              <View style={styles.statCard}>
                <Text style={[styles.statNumber, { color: '#8B5CF6' }]}>0</Text>
                <Text style={styles.statLabel}>Annonces</Text>
              </View>
            )}
            <View style={styles.statCard}>
              <Text style={[styles.statNumber, { color: '#F59E0B' }]}>2</Text>
              <Text style={styles.statLabel}>Messages</Text>
            </View>
          </View>
        )}

        {/* Visitor Notice */}
        {user?.type === 'visitor' && (
          <View style={styles.visitorNotice}>
            <FontAwesome name="info-circle" size={24} color="#3B82F6" />
            <View style={styles.visitorNoticeText}>
              <Text style={styles.visitorNoticeTitle}>Mode Visiteur</Text>
              <Text style={styles.visitorNoticeSubtitle}>
                Créez un compte acheteur pour sauvegarder vos favoris
              </Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/userType' as any)}>
              <FontAwesome name="arrow-circle-right" size={28} color="#3B82F6" />
            </TouchableOpacity>
          </View>
        )}

        {/* Featured Properties */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>À la Une</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/search' as any)}>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          {SAMPLE_PROPERTIES.filter(p => p.featured).map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </View>

        {/* All Properties */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Toutes les annonces</Text>
          {SAMPLE_PROPERTIES.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </View>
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
    backgroundColor: '#3B82F6',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#E0E7FF',
  },
  signupButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  signupButtonText: {
    color: '#3B82F6',
    fontWeight: 'bold',
    fontSize: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    gap: 10,
  },
  searchPlaceholder: {
    flex: 1,
    color: '#9CA3AF',
    fontSize: 14,
  },
  content: {
    flex: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  visitorNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    marginHorizontal: 20,
    marginTop: 20,
    padding: 15,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#BFDBFE',
    gap: 12,
  },
  visitorNoticeText: {
    flex: 1,
  },
  visitorNoticeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 2,
  },
  visitorNoticeSubtitle: {
    fontSize: 12,
    color: '#3B82F6',
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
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
});