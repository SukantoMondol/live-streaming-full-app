import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { authService } from '../../services/auth.service';
import { walletService } from '../../services/wallet.service';

const { width } = Dimensions.get('window');

interface AgentTopUpScreenProps {
  navigation: any;
}

const AgentTopUpScreen: React.FC<AgentTopUpScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [diamondBalance, setDiamondBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBalance();
  }, []);

  const fetchBalance = async () => {
    try {
      const balance = await walletService.getBalance();
      setDiamondBalance(balance.diamonds);
    } catch (error) {
      console.error("Failed to fetch balance", error);
    } finally {
      setLoading(false);
    }
  }

  const topUpPackages = [
    { id: 1, newAmount: '9200', originalAmount: '8600', price: '100$', rate: '1$=8600' },
    { id: 2, newAmount: '9400', originalAmount: '8600', price: '500$', rate: '1$=8600' },
    { id: 3, newAmount: '9700', originalAmount: '8600', price: '2000$', rate: '1$=8600' },
    { id: 4, newAmount: '9900', originalAmount: '8600', price: '5000$', rate: '1$=8600' },
  ];

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#A855F7" />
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
        <Text style={styles.headerTitle}>Top Up</Text>
        <TouchableOpacity onPress={() => navigation.navigate('DiamondRecords')}>
          <Text style={styles.recordsText}>Records</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 50, paddingHorizontal: 20 }}>

        {/* Diamond Balance Card */}
        <View style={styles.balanceSection}>
          <Text style={styles.sectionHeaderRight}>Diamonds</Text>
          <LinearGradient
            colors={['#FF6B9D', '#8B5CF6']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.balanceCard}
          >
            {/* Decorative Icon Background */}
            <Ionicons name="diamond" size={80} color="#8B5CF6" style={styles.bgIcon} />

            <View style={styles.balanceContent}>
              <Text style={styles.balanceValue}>{diamondBalance}</Text>
              <Text style={styles.balanceLabel}>Diamond Balance</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Top Up Grid */}
        <View style={styles.topUpSection}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Top Up</Text>
            <View style={styles.titleDivider} />
          </View>

          <View style={styles.grid}>
            {topUpPackages.map((pkg) => (
              <TouchableOpacity key={pkg.id} style={styles.gridItem}>
                <View style={styles.rateTag}>
                  <Text style={styles.rateText}>{pkg.rate}</Text>
                </View>

                <View style={styles.itemIcon}>
                  <Ionicons name="diamond" size={24} color="#8B5CF6" />
                </View>

                <Text style={styles.newAmount}>{pkg.newAmount}</Text>
                <Text style={styles.originalAmount}>{pkg.originalAmount}</Text>
                <Text style={styles.price}>{pkg.price}</Text>

              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recharge Notice */}
        <View style={styles.noticeSection}>
          <Text style={styles.sectionTitle}>Recharge Notice</Text>
          <View style={styles.noticeList}>
            <View style={styles.noticeItem}>
              <Text style={styles.noticeIndex}>1.</Text>
              <Text style={styles.noticeText}>Please Contact to Worldlive Admin for recharge</Text>
            </View>
            <View style={styles.noticeItem}>
              <Text style={styles.noticeIndex}>2.</Text>
              <Text style={styles.noticeText}>Refunds are not supported after successful recharge.</Text>
            </View>
            <View style={styles.noticeItem}>
              <Text style={styles.noticeIndex}>3.</Text>
              <Text style={styles.noticeText}>This is only for Coin seller Agents</Text>
            </View>
            <View style={styles.noticeItem}>
              <Text style={styles.noticeIndex}>4.</Text>
              <Text style={styles.noticeText}>Who recharge more than 2k $ they get coin grab in app</Text>
            </View>
          </View>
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
  recordsText: {
    fontSize: 14,
    color: 'black',
  },
  balanceSection: {
    marginBottom: 24,
  },
  sectionHeaderRight: {
    textAlign: 'right',
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 12,
  },
  balanceCard: {
    borderRadius: 16,
    padding: 24,
    overflow: 'hidden',
    height: 120,
    justifyContent: 'center',
    position: 'relative',
  },
  bgIcon: {
    position: 'absolute',
    left: -16,
    top: -16,
    opacity: 0.5,
  },
  balanceContent: {
    alignItems: 'flex-end',
  },
  balanceValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
  },
  topUpSection: {
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  titleDivider: {
    width: 32,
    height: 2,
    backgroundColor: 'black',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  gridItem: {
    width: (width - 40 - 16) / 2,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  rateTag: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#F97316',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  rateText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemIcon: {
    marginBottom: 12,
  },
  newAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  originalAmount: {
    fontSize: 12,
    color: '#6B7280',
    textDecorationLine: 'line-through',
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  noticeSection: {
    marginBottom: 20,
  },
  noticeList: {
    marginTop: 12,
    gap: 12,
  },
  noticeItem: {
    flexDirection: 'row',
    gap: 8,
  },
  noticeIndex: {
    fontWeight: 'bold',
    color: 'black',
  },
  noticeText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: 'black',
  },
});

export default AgentTopUpScreen;
