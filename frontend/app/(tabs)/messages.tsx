import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useApp } from '../../contexts/AppContext';

const SAMPLE_CONVERSATIONS = [
  {
    id: 1,
    agent: 'Ahmed Ben Ali',
    property: 'Appartement La Marsa',
    lastMessage: 'Bonjour, je suis intéressé par cette propriété...',
    time: '10:30',
    unread: 2,
    avatar: 'A',
  },
  {
    id: 2,
    agent: 'Fatima Trabelsi',
    property: 'Villa Gammarth',
    lastMessage: 'La visite est prévue pour demain à 14h',
    time: 'Hier',
    unread: 0,
    avatar: 'F',
  },
];

export default function MessagesScreen() {
  const router = useRouter();
  const { user } = useApp();

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
        <View style={styles.restrictedContainer}>
          <FontAwesome name="comments-o" size={80} color="#D1D5DB" />
          <Text style={styles.restrictedTitle}>Connexion requise</Text>
          <Text style={styles.restrictedText}>
            Connectez-vous pour accéder à vos messages
          </Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push('/login' as any)}
          >
            <Text style={styles.loginButtonText}>Se connecter</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <Text style={styles.headerSubtitle}>
          {SAMPLE_CONVERSATIONS.length} conversation{SAMPLE_CONVERSATIONS.length > 1 ? 's' : ''}
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {SAMPLE_CONVERSATIONS.map(conversation => (
          <TouchableOpacity
            key={conversation.id}
            style={styles.conversationCard}
          >
            <View style={styles.conversationAvatar}>
              <Text style={styles.conversationAvatarText}>
                {conversation.avatar}
              </Text>
            </View>
            <View style={styles.conversationContent}>
              <View style={styles.conversationHeader}>
                <Text style={styles.conversationAgent}>
                  {conversation.agent}
                </Text>
                <Text style={styles.conversationTime}>{conversation.time}</Text>
              </View>
              <Text style={styles.conversationProperty}>
                {conversation.property}
              </Text>
              <Text style={styles.conversationMessage} numberOfLines={1}>
                {conversation.lastMessage}
              </Text>
            </View>
            {conversation.unread > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadBadgeText}>
                  {conversation.unread}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {SAMPLE_CONVERSATIONS.length === 0 && (
          <View style={styles.emptyState}>
            <FontAwesome name="comments-o" size={80} color="#D1D5DB" />
            <Text style={styles.emptyStateTitle}>Aucun message</Text>
            <Text style={styles.emptyStateText}>
              Vos conversations apparaîtront ici
            </Text>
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
  conversationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 15,
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  conversationAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  conversationAvatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  conversationAgent: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  conversationTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  conversationProperty: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  conversationMessage: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  unreadBadge: {
    backgroundColor: '#3B82F6',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  unreadBadgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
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