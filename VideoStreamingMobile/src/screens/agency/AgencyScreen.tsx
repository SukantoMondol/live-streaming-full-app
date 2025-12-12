import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FooterBar from '../../components/FooterBar';

const { width } = Dimensions.get('window');

interface AgencyScreenProps {
  navigation: any;
}

const AgencyScreen: React.FC<AgencyScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [myAgency, setMyAgency] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchAgency = async () => {
      try {
        const agency = await agencyService.getMyAgency();
        setMyAgency(agency);
      } catch (error) {
        console.log('No agency found or error', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAgency();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#E8F8F0', '#F5E8FF']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Agency</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>

        {loading ? (
          <ActivityIndicator size="large" color="#A855F7" style={{ marginTop: 20 }} />
        ) : (
          <>
            {/* Logic: If owner -> Management, If member -> Agent Info, Else -> Join/Create */}

            {myAgency ? (
              <>
                {/* Management Dashboard (For Owners/Admins - simplistically assuming presence implies some management rights or just info) */}
                <TouchableOpacity
                  style={styles.cardContainer}
                  onPress={() => navigation.navigate('AgencyManagement')}
                >
                  <LinearGradient
                    colors={['#A855F7', '#EC4899']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.cardGradient}
                  >
                    <View style={styles.crownIcon}>
                      <FontAwesome5 name="chart-line" size={32} color="#F59E0B" />
                    </View>
                    <Text style={styles.cardText}>Agency Management</Text>
                    <Text style={{ color: 'white', marginTop: 4 }}>{myAgency.name}</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.cardContainer}
                  onPress={() => navigation.navigate('AgentInfo')}
                >
                  <LinearGradient
                    colors={['#60A5FA', '#3B82F6']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.cardGradient}
                  >
                    <View style={styles.crownIcon}>
                      <FontAwesome5 name="id-card" size={32} color="#F59E0B" />
                    </View>
                    <Text style={styles.cardText}>My Agent Info</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              <>
                {/* Become a Agent / Create Agency */}
                <TouchableOpacity
                  style={styles.cardContainer}
                  onPress={() => navigation.navigate('CreateAgency')}
                >
                  <LinearGradient
                    colors={['#68FF7F', '#FFB300']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }} // Approximate 252deg
                    style={styles.cardGradient}
                  >
                    <View style={styles.crownIcon}>
                      <FontAwesome5 name="crown" size={32} color="#F59E0B" />
                    </View>
                    <Text style={styles.cardText}>Create Agency</Text>
                  </LinearGradient>
                </TouchableOpacity>

                {/* Join Agency Button */}
                <TouchableOpacity
                  style={styles.cardContainer}
                  onPress={() => navigation.navigate('JoinAgency')}
                >
                  <LinearGradient
                    colors={['#FFC0C0', '#ED7FF0']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }} // Approximate 249deg
                    style={styles.cardGradient}
                  >
                    <View style={styles.crownIcon}>
                      <FontAwesome5 name="users" size={32} color="#F59E0B" />
                    </View>
                    <Text style={styles.cardText}>Join Agency</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            )}

            {/* Become a Coin Seller Button - Always Visible */}
            <TouchableOpacity
              style={styles.cardContainer}
              onPress={() => navigation.navigate('CoinSeller')}
            >
              <LinearGradient
                colors={['#6778FE', '#36FFDD']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }} // Approximate 299deg
                style={styles.cardGradient}
              >
                <View style={styles.crownIcon}>
                  <FontAwesome5 name="coins" size={32} color="#F59E0B" />
                </View>
                <Text style={styles.cardText}>Become a coin seller</Text>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}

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
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  cardContainer: {
    width: '100%',
    height: 140, // Reduced height slightly to fit more
    marginBottom: 24,
    borderRadius: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardGradient: {
    flex: 1,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 2,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  crownIcon: {
    position: 'absolute',
    top: -16,
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  cardText: {
    fontSize: 20,
    fontWeight: '600',
    color: 'black',
    marginTop: 16,
  },
});

export default AgencyScreen;
