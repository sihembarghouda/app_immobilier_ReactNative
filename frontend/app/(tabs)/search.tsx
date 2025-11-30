import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { SAMPLE_PROPERTIES, PROPERTY_TYPES, TRANSACTION_TYPES } from '../../utils/constants';

export default function SearchScreen() {
  const router = useRouter();
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    transaction: '',
    minPrice: '',
    maxPrice: '',
  });

  const filteredProperties = SAMPLE_PROPERTIES.filter(property => {
    if (filters.search && 
        !property.location.toLowerCase().includes(filters.search.toLowerCase()) &&
        !property.title.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    if (filters.type && property.type !== filters.type) return false;
    if (filters.transaction && property.transaction !== filters.transaction) return false;
    if (filters.minPrice && property.price < parseInt(filters.minPrice)) return false;
    if (filters.maxPrice && property.price > parseInt(filters.maxPrice)) return false;
    return true;
  });

  const resetFilters = () => {
    setFilters({
      search: '',
      type: '',
      transaction: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recherche</Text>
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <FontAwesome name="search" size={20} color="#9CA3AF" />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher..."
          value={filters.search}
          onChangeText={(text) => setFilters({ ...filters, search: text })}
        />
        {filters.search !== '' && (
          <TouchableOpacity onPress={() => setFilters({ ...filters, search: '' })}>
            <FontAwesome name="times-circle" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Filters Section */}
        <View style={styles.filtersSection}>
          <Text style={styles.filtersTitle}>Filtres</Text>

          {/* Property Type */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Type de bien</Text>
            <View style={styles.chipContainer}>
              {PROPERTY_TYPES.map(type => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.chip,
                    filters.type === type && styles.chipActive,
                  ]}
                  onPress={() =>
                    setFilters({
                      ...filters,
                      type: filters.type === type ? '' : type,
                    })
                  }
                >
                  <Text
                    style={[
                      styles.chipText,
                      filters.type === type && styles.chipTextActive,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Transaction Type */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Transaction</Text>
            <View style={styles.chipContainer}>
              {TRANSACTION_TYPES.map(type => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.chip,
                    filters.transaction === type && styles.chipActive,
                  ]}
                  onPress={() =>
                    setFilters({
                      ...filters,
                      transaction: filters.transaction === type ? '' : type,
                    })
                  }
                >
                  <Text
                    style={[
                      styles.chipText,
                      filters.transaction === type && styles.chipTextActive,
                    ]}
                  >
                    {type}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Price Range */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Budget (TND)</Text>
            <View style={styles.priceInputs}>
              <TextInput
                style={styles.priceInput}
                placeholder="Min"
                keyboardType="numeric"
                value={filters.minPrice}
                onChangeText={(text) => setFilters({ ...filters, minPrice: text })}
              />
              <Text style={styles.priceSeparator}>-</Text>
              <TextInput
                style={styles.priceInput}
                placeholder="Max"
                keyboardType="numeric"
                value={filters.maxPrice}
                onChangeText={(text) => setFilters({ ...filters, maxPrice: text })}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.resetButton} onPress={resetFilters}>
            <FontAwesome name="refresh" size={18} color="#3B82F6" />
            <Text style={styles.resetButtonText}>Réinitialiser</Text>
          </TouchableOpacity>
        </View>

        {/* Results */}
        <View style={styles.resultsSection}>
          <Text style={styles.resultsCount}>
            {filteredProperties.length} résultat{filteredProperties.length > 1 ? 's' : ''}
          </Text>

          {filteredProperties.map(property => (
            <TouchableOpacity
              key={property.id}
              style={styles.propertyCard}
              onPress={() => router.push({
                pathname: '/propertyDetail',
                params: { id: property.id }
              } as any)}
            >
              <Image source={{ uri: property.image }} style={styles.propertyImage} />
              <View style={styles.propertyInfo}>
                <Text style={styles.propertyTitle} numberOfLines={2}>{property.title}</Text>
                <Text style={styles.propertyLocation} numberOfLines={1}>
                  📍 {property.location}
                </Text>
                <Text style={styles.propertyPrice}>
                  {property.price.toLocaleString()} TND
                  {property.transaction === 'Location' && '/mois'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}

          {filteredProperties.length === 0 && (
            <View style={styles.emptyState}>
              <FontAwesome name="search" size={64} color="#D1D5DB" />
              <Text style={styles.emptyStateText}>Aucun résultat trouvé</Text>
              <Text style={styles.emptyStateSubtext}>
                Essayez de modifier vos critères de recherche
              </Text>
            </View>
          )}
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
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchInput: {
    flex: 1,
    height: 50,
    marginLeft: 10,
    fontSize: 16,
    color: '#1F2937',
  },
  content: {
    flex: 1,
  },
  filtersSection: {
    backgroundColor: '#FFF',
    padding: 20,
    marginBottom: 10,
  },
  filtersTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
  },
  filterGroup: {
    marginBottom: 20,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
    marginBottom: 10,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipActive: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  chipText: {
    fontSize: 14,
    color: '#6B7280',
  },
  chipTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  priceInputs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  priceInput: {
    flex: 1,
    height: 50,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  priceSeparator: {
    fontSize: 18,
    color: '#9CA3AF',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3B82F6',
    gap: 8,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3B82F6',
  },
  resultsSection: {
    padding: 20,
  },
  resultsCount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 15,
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
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  propertyPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6B7280',
    marginTop: 15,
    marginBottom: 5,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});