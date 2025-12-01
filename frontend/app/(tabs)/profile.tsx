import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useApp } from '../../contexts/AppContext';
import { USER_TYPES } from '../../utils/constants';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, favorites } = useApp();

  useEffect(() => {
    console.log('ProfileScreen - user:', user);
  }, [user]);

  const handleLogout = async () => {
    try {
      await logout();
      // Le composant va automatiquement afficher l'écran "Non connecté"
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      Alert.alert('Erreur', 'Une erreur est survenue lors de la déconnexion');
    }
  };

  const confirmLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Se déconnecter',
          style: 'destructive',
          onPress: handleLogout,
        },
      ]
    );
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
        <View style={styles.notLoggedInContainer}>
          <FontAwesome name="user-circle-o" size={100} color="#D1D5DB" />
          <Text style={styles.notLoggedInTitle}>Non connecté</Text>
          <Text style={styles.notLoggedInText}>
            Créez un compte pour accéder à votre profil
          </Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push('/userType' as any)}
          >
              <Text style={styles.loginButtonText}>S&apos;inscrire / Se connecter</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const userTypeInfo = USER_TYPES.find(t => t.type === user.type);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3B82F6" />
      
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarEmoji}>{userTypeInfo?.icon}</Text>
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userType}>{userTypeInfo?.title}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Menu Items */}
        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="user" size={22} color="#3B82F6" />
              </View>
              <Text style={styles.menuItemText}>Modifier le profil</Text>
            </View>
            <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          {user.type === 'seller' && (
            <TouchableOpacity style={styles.menuItem}>
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIconContainer}>
                  <FontAwesome name="home" size={22} color="#3B82F6" />
                </View>
                <Text style={styles.menuItemText}>Mes annonces</Text>
              </View>
              <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}

          {user.type === 'buyer' && (
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => router.push('/(tabs)/favorites' as any)}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIconContainer}>
                  <FontAwesome name="heart" size={22} color="#3B82F6" />
                </View>
                <Text style={styles.menuItemText}>
                  Favoris ({favorites.length})
                </Text>
              </View>
              <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="bell" size={22} color="#3B82F6" />
              </View>
              <Text style={styles.menuItemText}>Notifications</Text>
            </View>
            <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Settings */}
        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Paramètres</Text>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="language" size={22} color="#3B82F6" />
              </View>
              <Text style={styles.menuItemText}>Langue</Text>
            </View>
            <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="shield" size={22} color="#3B82F6" />
              </View>
              <Text style={styles.menuItemText}>Confidentialité</Text>
            </View>
            <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuIconContainer}>
                <FontAwesome name="question-circle" size={22} color="#3B82F6" />
              </View>
              <Text style={styles.menuItemText}>Aide & Support</Text>
            </View>
            <FontAwesome name="chevron-right" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* Visitor Upgrade Notice */}
        {user.type === 'visitor' && (
          <View style={styles.upgradeNotice}>
            <FontAwesome name="star" size={24} color="#F59E0B" />
            <View style={styles.upgradeNoticeText}>
              <Text style={styles.upgradeNoticeTitle}>
                Passer en compte premium
              </Text>
              <Text style={styles.upgradeNoticeSubtitle}>
                Accédez à plus de fonctionnalités
              </Text>
            </View>
            <TouchableOpacity
                style={styles.upgradeButton}
                onPress={() => router.push('/userType' as any)}
              >
                <Text style={styles.upgradeButtonText}>Mettre à niveau</Text>
              </TouchableOpacity>
          </View>
        )}

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={confirmLogout}>
          <FontAwesome name="sign-out" size={22} color="#EF4444" />
          <Text style={styles.logoutButtonText}>Déconnexion</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text style={styles.appVersion}>Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  profileHeader: {
    backgroundColor: '#3B82F6',
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarEmoji: {
    fontSize: 50,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  userType: {
    fontSize: 16,
    color: '#E0E7FF',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#BFDBFE',
  },
  content: {
    flex: 1,
  },
  menuSection: {
    backgroundColor: '#FFF',
    marginTop: 15,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    marginTop: 8,
    marginBottom: 8,
    marginLeft: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  upgradeNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    marginHorizontal: 15,
    marginTop: 20,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  upgradeNoticeText: {
    flex: 1,
    marginLeft: 12,
  },
  upgradeNoticeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 2,
  },
  upgradeNoticeSubtitle: {
    fontSize: 12,
    color: '#B45309',
  },
  upgradeButton: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  upgradeButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFF',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEE2E2',
    marginHorizontal: 15,
    marginTop: 20,
    marginBottom: 10,
    padding: 15,
    borderRadius: 12,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EF4444',
    marginLeft: 8,
  },
  appVersion: {
    textAlign: 'center',
    fontSize: 12,
    color: '#9CA3AF',
    marginVertical: 20,
  },
  notLoggedInContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  notLoggedInTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 20,
    marginBottom: 8,
  },
  notLoggedInText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
  },
  loginButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});