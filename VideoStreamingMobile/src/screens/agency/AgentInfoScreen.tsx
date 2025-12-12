import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { agencyService, Agency } from '../../services/agency.service';
import { authService, User } from '../../services/auth.service';

interface AgentInfoScreenProps {
  navigation: any;
}

const AgentInfoScreen: React.FC<AgentInfoScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [agency, setAgency] = useState<Agency | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const myAgency = await agencyService.getMyAgency();
      setAgency(myAgency);
    } catch (error) {
      console.error("Error fetching agent info", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#A855F7" />
      </View>
    );
  }

  // Fallback if no agency found, display meaningful message or redirect
  if (!agency) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={['#D4F4DD', '#E8D5FF']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
        <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="chevron-back" size={24} color="black" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Agent</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>You do not belong to an agency yet.</Text>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#D4F4DD', '#E8D5FF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Agent</Text>
        <View style={styles.supportButton}>
          <Ionicons name="headset" size={20} color="white" />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>

        {/* Profile Picture */}
        <View style={styles.profileContainer}>
          <Image source={require('../../../assets/user.jpg')} style={styles.profileImage} />
        </View>

        {/* Agency Name */}
        <Text style={styles.agencyName}>{agency.name}</Text>

        {/* Description */}
        <Text style={styles.description}>
          {agency.description || `You have already become a member of the [${agency.name}]. Please contact official customer service or the agency leader if you have any problems`}
        </Text>

        {/* Contact Cards */}
        <View style={styles.cardsContainer}>
          {/* Agent WorldLive ID Card */}
          <LinearGradient
            colors={['#87CEEB', '#DDA0DD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.card}
          >
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.cardLabel}>Agent Owner ID</Text>
                <Text style={styles.cardValue}>ID: {agency.ownerId?.substring(0, 8)}</Text>
              </View>
              <TouchableOpacity style={styles.copyButton}>
                <Ionicons name="copy-outline" size={16} color="black" />
              </TouchableOpacity>
            </View>
          </LinearGradient>

          {/* Agent WhatsApp Card */}
          <LinearGradient
            colors={['#FFB6C1', '#DDA0DD']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.card}
          >
            <View style={styles.cardContent}>
              <View>
                <Text style={styles.cardLabel}>Agent Created At</Text>
                <Text style={styles.cardValue}>{new Date(agency.createdAt).toLocaleDateString()}</Text>
              </View>
              <TouchableOpacity style={styles.copyButton}>
                <Ionicons name="copy-outline" size={16} color="black" />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  supportButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  profileImage: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: 'white',
  },
  agencyName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: 'black',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
    opacity: 0.8,
  },
  cardsContainer: {
    gap: 16,
  },
  card: {
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 8,
  },
  cardValue: {
    fontSize: 16,
    color: 'black',
  },
  copyButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AgentInfoScreen;
