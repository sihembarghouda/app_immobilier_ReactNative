import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAppContext } from '@/contexts/AppContext';
import { Fonts } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function PublishScreen() {
  const { user } = useAppContext();
  const router = useRouter();

  const handleNavigateToLogin = () => {
    (router.push as any)('/login');
  };

  // Si l'utilisateur n'est pas connecté ou n'est pas un vendeur
  if (!user || user.type !== 'seller') {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.contentContainer}>
          <IconSymbol 
            name="exclamationmark.triangle.fill" 
            size={80} 
            color="#FF9500"
            style={styles.icon}
          />
          
          <ThemedText 
            type="title" 
            style={[styles.title, { fontFamily: Fonts.rounded }]}
          >
            Compte vendeur requis
          </ThemedText>
          
          <ThemedText style={styles.message}>
            Pour publier une annonce immobilière, vous devez avoir un compte vendeur.
          </ThemedText>
          
          <ThemedText style={styles.subMessage}>
            Veuillez vous connecter avec un compte vendeur ou créer un nouveau compte.
          </ThemedText>
          
          <TouchableOpacity 
            style={styles.button}
            onPress={handleNavigateToLogin}
          >
            <ThemedText style={styles.buttonText}>
              Se connecter
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    );
  }

  // Si l'utilisateur est un vendeur connecté
  return (
    <ThemedView style={styles.container}>
      <View style={styles.contentContainer}>
        <ThemedText 
          type="title" 
          style={[styles.title, { fontFamily: Fonts.rounded }]}
        >
          Publier une annonce
        </ThemedText>
        
        <ThemedText style={styles.message}>
          Formulaire de publication à venir...
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  icon: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 24,
  },
  subMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.7,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    minWidth: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
