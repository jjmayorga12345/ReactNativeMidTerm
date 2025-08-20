import React, { useCallback } from 'react';
import { View, FlatList, RefreshControl, TouchableOpacity, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFavorites } from '../context/FavoritesContext';
import ProductCard from '../components/ProductCard';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RootTabParamList } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';

export default function FavoritesScreen() {
  const { favorites, removeById, reload } = useFavorites();
  const nav = useNavigation<BottomTabNavigationProp<RootTabParamList>>();

  useFocusEffect(useCallback(() => { reload(); }, [reload]));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F2F3F5' }} edges={['top']}>
      {}
      <View style={{ paddingHorizontal: 16, paddingBottom: 8, paddingTop: 4 }}>
        <Text style={{ fontSize: 22, fontWeight: '700' }}>Favorites List</Text>
      </View>

      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 16 }}
        data={favorites}
        keyExtractor={(i) => String(i.id)}
        refreshControl={<RefreshControl refreshing={false} onRefresh={reload} />}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() =>
              nav.navigate('ScannerStack', {
                screen: 'ProductDetail',
                params: { productUrl: item.url },
              })
            }
            right={
              <TouchableOpacity onPress={() => removeById(item.id)} accessibilityLabel="delete-favorite">
                <Ionicons name="trash-outline" size={22} />
              </TouchableOpacity>
            }
          />
        )}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 48 }}>
            <Text style={{ opacity: 0.6 }}>No favorites yet</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
