import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { USER_TYPES } from '../utils/constants';

export default function UserTypeScreen() {
  const router = useRouter();

  const handleUserTypeSelect = (userType: any) => {
    if (userType.type === 'visitor') {
      router.push('/(tabs)');
    } else {
      router.push({
        pathname: '/register',
        params: { userType: userType.type }
      } as any);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3B82F6" />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.push('/(tabs)')}
          style={styles.backButton}
        >
          <FontAwesome name="arrow-left" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <FontAwesome name="user-circle" size={64} color="#FFF" style={styles.icon} />
        <Text style={styles.title}>Type de compte</Text>
        <Text style={styles.subtitle}>Comment souhaitez-vous utiliser l&apos;app ?</Text>

        <View style={styles.typeList}>
          {USER_TYPES.map((userType) => (
            <TouchableOpacity
              key={userType.type}
              style={styles.typeCard}
              onPress={() => handleUserTypeSelect(userType)}
              activeOpacity={0.7}
            >
              <Text style={styles.typeIcon}>{userType.icon}</Text>
              <View style={styles.typeInfo}>
                <Text style={styles.typeTitle}>{userType.title}</Text>
                <Text style={styles.typeDescription}>{userType.description}</Text>
              </View>
              <FontAwesome name="chevron-right" size={20} color="#3B82F6" />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.loginLink}
          onPress={() => router.push('/login' as any)}
        >
          <Text style={styles.loginText}>Déjà inscrit ? Se connecter</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3B82F6',
  },
  header: {
    padding: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  icon: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#E0E7FF',
    marginBottom: 40,
    textAlign: 'center',
  },
  typeList: {
    width: '100%',
  },
  typeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  typeIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  typeInfo: {
    flex: 1,
  },
  typeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  typeDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  loginLink: {
    marginTop: 20,
    alignItems: 'center',
  },
  loginText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});