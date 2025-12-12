import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Dimensions, ActivityIndicator, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import FooterBar from '../../components/FooterBar';
import userService from '../../services/user.service';

const { width } = Dimensions.get('window');

interface SearchScreenProps {
  navigation: any;
}

const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const allUsers = await userService.getAllUsers();
      setUsers(allUsers);
    } catch (error) {
      console.error('Failed to load users:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
    setRefreshing(false);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadUsers();
      return;
    }

    try {
      setLoading(true);
      const allUsers = await userService.getAllUsers();
      const filtered = allUsers.filter((user: any) =>
        user.nickname?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.id?.toString().includes(searchQuery)
      );
      setUsers(filtered);

      // Add to recent searches
      if (!recentSearches.includes(searchQuery)) {
        setRecentSearches(prev => [searchQuery, ...prev].slice(0, 12));
      }
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRecentSearch = (query: string) => {
    setSearchQuery(query);
    setTimeout(() => handleSearch(), 100);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a4d5c', '#4a2c5a', '#d45a5a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={{ paddingTop: insets.top + 10, paddingHorizontal: 20 }}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <BlurView intensity={20} tint="light" style={styles.searchBlur}>
            <Ionicons name="search" size={20} color="rgba(255,255,255,0.7)" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search users..."
              placeholderTextColor="rgba(255,255,255,0.7)"
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color="rgba(255,255,255,0.7)" />
              </TouchableOpacity>
            )}
          </BlurView>
        </View>

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <View style={styles.recentSection}>
            <BlurView intensity={30} tint="dark" style={styles.recentContainer}>
              <View style={styles.recentHeader}>
                <Text style={styles.sectionTitle}>Recent</Text>
                <TouchableOpacity
                  style={styles.exploreButton}
                  onPress={() => setRecentSearches([])}
                >
                  <Text style={styles.exploreText}>Clear</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.tagsGrid}>
                {recentSearches.map((search, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.tag}
                    onPress={() => handleRecentSearch(search)}
                  >
                    <Text style={styles.tagText}>{search}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </BlurView>
          </View>
        )}
      </View>

      {/* Results Grid */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
        }
      >
        {loading ? (
          <View style={{ padding: 40, alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#fff" />
            <Text style={{ color: '#fff', marginTop: 10 }}>Searching...</Text>
          </View>
        ) : users.length === 0 ? (
          <View style={{ padding: 40, alignItems: 'center' }}>
            <Text style={{ color: '#fff', fontSize: 16 }}>No users found</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {users.map((user, index) => (
              <TouchableOpacity
                key={user.id}
                style={styles.cardContainer}
                onPress={() => navigation.navigate('Profile', { userId: user.id })}
              >
                <View style={styles.cardImagePlaceholder}>
                  <LinearGradient
                    colors={['#8B5CF6', '#EC4899']}
                    style={StyleSheet.absoluteFill}
                  />
                  <View style={styles.cardImageContent}>
                    <Text style={{ fontSize: 40, color: '#fff' }}>
                      {user.nickname?.[0]?.toUpperCase() || '👤'}
                    </Text>
                  </View>
                </View>

                <View style={styles.cardOverlay}>
                  <Ionicons name="star" size={12} color="#FACC15" />
                  <Text style={{ color: '#fff', fontSize: 10, marginLeft: 2 }}>
                    {user.level || 1}
                  </Text>
                </View>

                <View style={styles.cardInfo}>
                  <Text style={styles.userName} numberOfLines={1}>
                    {user.nickname || 'User'}
                  </Text>
                  <Text style={styles.userId}>ID: {user.id}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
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
    backgroundColor: '#000',
  },
  searchContainer: {
    marginBottom: 20,
  },
  searchBlur: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    overflow: 'hidden',
  },
  searchInput: {
    flex: 1,
    color: 'white',
    fontSize: 14,
  },
  recentSection: {
    marginBottom: 20,
  },
  recentContainer: {
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  exploreButton: {
    backgroundColor: '#4ADE80',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  exploreText: {
    color: '#1F2937',
    fontSize: 10,
    fontWeight: '600',
  },
  tagsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  tagText: {
    color: 'white',
    fontSize: 12,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cardContainer: {
    width: (width - 40 - 15) / 2,
    height: 220,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    position: 'relative',
  },
  cardImagePlaceholder: {
    height: 170,
    width: '100%',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  cardImageContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardOverlay: {
    position: 'absolute',
    bottom: 55,
    left: '50%',
    transform: [{ translateX: -20 }],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  cardInfo: {
    padding: 10,
  },
  userName: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 2,
  },
  userId: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
  },
});

export default SearchScreen;
