import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Alert, Image, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { agencyService } from '../../services/agency.service';
import { authService } from '../../services/auth.service';

interface AddHostPageProps {
  navigation: any;
}

const AddHostPage: React.FC<AddHostPageProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [formData, setFormData] = useState({
    hostId: '',
    hostName: '',
    phone: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [hosts, setHosts] = useState<any[]>([]);
  const [fetchingHosts, setFetchingHosts] = useState(true);

  useEffect(() => {
    fetchHosts();
  }, []);

  const fetchHosts = async () => {
    try {
      const myHosts = await agencyService.getMyHosts();
      setHosts(myHosts);
    } catch (error) {
      console.error("Failed to fetch hosts", error);
    } finally {
      setFetchingHosts(false);
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.hostId || !formData.hostName || !formData.phone) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      await agencyService.addHost(formData.hostId, formData.hostName, formData.phone, formData.email);
      Alert.alert('Success', 'Host added successfully!');
      setFormData({ hostId: '', hostName: '', phone: '', email: '' });
      fetchHosts(); // Refresh list
    } catch (error) {
      Alert.alert('Error', 'Failed to add host');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveHost = async (hostId: string) => {
    Alert.alert(
      'Confirm Remove',
      'Are you sure you want to remove this host?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove', style: 'destructive', onPress: async () => {
            try {
              await agencyService.removeHost(hostId);
              fetchHosts();
            } catch (error) {
              Alert.alert('Error', 'Failed to remove host');
            }
          }
        }
      ]
    );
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
        <Text style={styles.headerTitle}>Add Host</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>

        {/* Host Information Form */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Host Information</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Host ID / WorldLive ID *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Host ID"
              placeholderTextColor="#9CA3AF"
              value={formData.hostId}
              onChangeText={(text) => handleInputChange('hostId', text)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Host Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Host Name"
              placeholderTextColor="#9CA3AF"
              value={formData.hostName}
              onChangeText={(text) => handleInputChange('hostName', text)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Phone Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Phone Number"
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={(text) => handleInputChange('phone', text)}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Email (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Email"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              value={formData.email}
              onChangeText={(text) => handleInputChange('email', text)}
            />
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleSubmit} disabled={loading}>
            <LinearGradient
              colors={['#A855F7', '#D946EF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.addGradient}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={styles.addButtonText}>Add Host</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* My Hosts List */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>My Hosts</Text>

          {fetchingHosts ? (
            <ActivityIndicator color="#A855F7" style={{ marginVertical: 20 }} />
          ) : hosts.length === 0 ? (
            <Text style={{ textAlign: 'center', color: '#6B7280', marginVertical: 20 }}>No hosts added yet</Text>
          ) : (
            hosts.map((host, index) => (
              <View key={host.id} style={[styles.hostItem, index === hosts.length - 1 && { borderBottomWidth: 0 }]}>
                <View style={styles.hostInfo}>
                  <View style={styles.hostAvatar}>
                    <Ionicons name="person" size={20} color="#9333EA" />
                  </View>
                  <View>
                    <Text style={styles.hostName}>{host.name}</Text>
                    <Text style={styles.hostId}>ID: {host.id}</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => handleRemoveHost(host.id)}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

      </ScrollView>

      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <FooterBar />
      </View>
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
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 20,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: 'black',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: 'black',
  },
  addButton: {
    height: 52,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
  },
  addGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hostItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  hostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hostAvatar: {
    width: 40,
    height: 40,
    backgroundColor: '#F3E8FF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hostName: {
    fontSize: 14,
    fontWeight: '600',
    color: 'black',
  },
  hostId: {
    fontSize: 12,
    color: '#6B7280',
  },
  removeText: {
    color: '#EF4444',
    fontSize: 14,
  },
});

export default AddHostPage;
