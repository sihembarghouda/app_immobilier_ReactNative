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
  Linking,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useApp } from '../contexts/AppContext';
import { SAMPLE_PROPERTIES } from '../utils/constants';

export default function PropertyDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { user, favorites, addFavorite, removeFavorite } = useApp();
  
  const propertyId = parseInt(params.id as string);
  const property = SAMPLE_PROPERTIES.find(p => p.id === propertyId);

  if (!property) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Propriété non trouvée</Text>
          <TouchableOpacity
            style={styles.backToHomeButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backToHomeButtonText}>Retour</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const isFavorite = favorites.includes(property.id);
  const canFavorite = user?.type === 'buyer';

  const handleFavoritePress = async () => {
    if (!canFavorite) {
      Alert.alert(
        'Fonction réservée',
        'Seuls les acheteurs peuvent ajouter des favoris.',
        [{ text: 'OK' }]
      );
      return;
    }

    try {
      if (isFavorite) {
        await removeFavorite(property.id);
      } else {
        await addFavorite(property.id);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Erreur', 'Impossible de modifier les favoris');
    }
  };

  const formatPrice = (price: number, transaction: string) => {
    return transaction === 'Location'
      ? `${price.toLocaleString()} TND/mois`
      : `${price.toLocaleString()} TND`;
  };

  const handleCall = () => {
    Linking.openURL(`tel:${property.agent.phone}`);
  };

  const handleMessage = () => {
    if (!user) {
      Alert.alert(
        'Connexion requise',
        'Veuillez vous connecter pour envoyer un message',
        [
          { text: 'Annuler', style: 'cancel' },
          { text: 'Se connecter', onPress: () => router.push('/login' as any) },
        ]
      );
      return;
    }
    router.push('/(tabs)/messages' as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: property.image }} style={styles.image} />
          
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <FontAwesome name="arrow-left" size={24} color="#FFF" />
          </TouchableOpacity>

          {/* Favorite Button */}
          <TouchableOpacity
            style={[styles.favoriteButton, !canFavorite && styles.favoriteButtonDisabled]}
            onPress={handleFavoritePress}
          >
            <FontAwesome
              name={isFavorite ? 'heart' : 'heart-o'}
              size={24}
              color={isFavorite ? '#EF4444' : '#1F2937'}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Price & Title */}
          <View style={styles.priceSection}>
            <Text style={styles.price}>
              {formatPrice(property.price, property.transaction)}
            </Text>
            <View style={styles.transactionBadge}>
              <Text style={styles.transactionBadgeText}>{property.transaction}</Text>
            </View>
          </View>

          <Text style={styles.title}>{property.title}</Text>
          
          <View style={styles.locationRow}>
            <FontAwesome name="map-marker" size={20} color="#3B82F6" />
            <Text style={styles.location}>{property.location}</Text>
          </View>

          {/* Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureCard}>
              <FontAwesome name="bed" size={32} color="#3B82F6" />
              <Text style={styles.featureNumber}>{property.bedrooms}</Text>
              <Text style={styles.featureLabel}>Chambres</Text>
            </View>
            <View style={styles.featureCard}>
              <FontAwesome name="bath" size={32} color="#3B82F6" />
              <Text style={styles.featureNumber}>{property.bathrooms}</Text>
              <Text style={styles.featureLabel}>Salles de bain</Text>
            </View>
            <View style={styles.featureCard}>
              <FontAwesome name="arrows-alt" size={32} color="#3B82F6" />
              <Text style={styles.featureNumber}>{property.area}</Text>
              <Text style={styles.featureLabel}>m²</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{property.description}</Text>
          </View>

          {/* Agent Info */}
          <View style={styles.agentSection}>
            <Text style={styles.sectionTitle}>Agent Immobilier</Text>
            <View style={styles.agentCard}>
              <View style={styles.agentAvatar}>
                <Text style={styles.agentAvatarText}>
                  {property.agent.name.charAt(0)}
                </Text>
              </View>
              <View style={styles.agentInfo}>
                <Text style={styles.agentName}>{property.agent.name}</Text>
                <Text style={styles.agentTitle}>Agent certifié</Text>
                <View style={styles.agentRating}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <FontAwesome key={i} name="star" size={14} color="#F59E0B" />
                  ))}
                  <Text style={styles.agentRatingText}>5.0</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.agentContact}>
              <TouchableOpacity style={styles.agentContactItem} onPress={handleCall}>
                <FontAwesome name="phone" size={18} color="#3B82F6" />
                <Text style={styles.agentContactText}>{property.agent.phone}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.agentContactItem}>
                <FontAwesome name="envelope" size={18} color="#3B82F6" />
                <Text style={styles.agentContactText}>{property.agent.email}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.callButton]}
          onPress={handleCall}
        >
          <FontAwesome name="phone" size={20} color="#FFF" />
          <Text style={styles.actionButtonText}>Appeler</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.messageButton]}
          onPress={handleMessage}
        >
          <FontAwesome name="comment" size={20} color="#3B82F6" />
          <Text style={[styles.actionButtonText, styles.messageButtonText]}>
            Message
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#1F2937',
    marginBottom: 20,
  },
  backToHomeButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  backToHomeButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 350,
    backgroundColor: '#E5E7EB',
  },
  backButton: {
    position: 'absolute',
    top: 15,
    left: 15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  favoriteButtonDisabled: {
    opacity: 0.5,
  },
  content: {
    padding: 20,
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  transactionBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  transactionBadgeText: {
    color: '#3B82F6',
    fontWeight: 'bold',
    fontSize: 14,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    gap: 5,
  },
  location: {
    fontSize: 16,
    color: '#6B7280',
  },
  featuresContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 25,
  },
  featureCard: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  featureNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 8,
    marginBottom: 4,
  },
  featureLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 24,
  },
  agentSection: {
    marginBottom: 25,
  },
  agentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  agentAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  agentAvatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  agentInfo: {
    flex: 1,
  },
  agentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  agentTitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 6,
  },
  agentRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  agentRatingText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F59E0B',
    marginLeft: 6,
  },
  agentContact: {
    gap: 10,
  },
  agentContactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  agentContactText: {
    fontSize: 16,
    color: '#3B82F6',
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderRadius: 12,
    gap: 8,
  },
  callButton: {
    backgroundColor: '#3B82F6',
  },
  messageButton: {
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
  },
  messageButtonText: {
    color: '#3B82F6',
  },
});