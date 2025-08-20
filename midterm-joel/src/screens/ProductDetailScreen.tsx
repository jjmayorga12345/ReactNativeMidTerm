import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Image, TouchableOpacity, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScannerStackParamList, Product } from '../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';

type Props = NativeStackScreenProps<ScannerStackParamList, 'ProductDetail'>;

type DummyJson = {
  id: number;
  title: string;
  price: number;
  images?: string[];
  thumbnail?: string;
  category?: string;
  rating?: number;
  reviews?: { rating: number }[];
};

export default function ProductDetailScreen({ route, navigation }: Props) {
  const { productUrl } = route.params;
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);
  const [data, setData] = useState<DummyJson | null>(null);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: 'Product',
      headerLeft: () => (
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingRight: 12 }}>
          <Ionicons name="chevron-back" size={24} />
        </TouchableOpacity>
      ),
      headerRight: () => {
        const fav = data ? isFavorite(data.id) : false;
        return <Ionicons name={fav ? 'heart' : 'heart-outline'} size={24} color={fav ? 'red' : 'black'} />;
      },
    });
  }, [navigation, data, isFavorite]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setErr(null);
    fetch(productUrl)
      .then(async r => {
        if (!r.ok) throw new Error('Bad status');
        const j = (await r.json()) as DummyJson;
        if (!alive) return;
        setData(j);
      })
      .catch(() => alive && setErr('Failed to load'))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [productUrl]);

  const product: Product | null = useMemo(() => {
    if (!data) return null;
    const first = data.images?.[0] ?? data.thumbnail ?? '';
    return { id: data.id, title: data.title, price: data.price, image: first, url: productUrl };
  }, [data, productUrl]);

  if (loading) return <View style={styles.center}><ActivityIndicator /></View>;
  if (err || !product) return <View style={styles.center}><Text>Could not load product.</Text></View>;

  const fav = isFavorite(product.id);
  const onToggle = async () => {
    await toggleFavorite(product);
    Alert.alert(fav ? 'Removed from favorites' : 'Added to favorites');
  };

  const category = data?.category ?? 'Product';
  const rating = Math.round((data?.rating ?? 0) * 2) / 2;
  const reviewCount = data?.reviews?.length ?? Math.floor((data?.rating ?? 0) * 20);

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <Image source={{ uri: product.image }} style={styles.hero} />

      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
          <TouchableOpacity onPress={onToggle} accessibilityLabel="favorite-toggle">
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={28} color={fav ? 'red' : 'black'} />
          </TouchableOpacity>
        </View>

        <View style={styles.chip}>
          <Text style={styles.chipText}>{capitalize(category)}</Text>
        </View>

        <View style={[styles.row, { marginTop: 8, alignItems: 'center', gap: 6 }]}>
          {renderStars(rating)}
          <Text style={{ opacity: 0.7 }}>{reviewCount} reviews</Text>
        </View>

        <Text style={styles.price}>${product.price.toFixed(2)}</Text>

        <TouchableOpacity style={styles.primaryBtn} activeOpacity={0.8}>
          <Text style={styles.primaryBtnText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} activeOpacity={0.8}>
          <Text style={styles.secondaryBtnText}>Buy now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function renderStars(value: number) {
  const items = [];
  for (let i = 1; i <= 5; i++) {
    const diff = value - i;
    const name = diff >= 0 ? 'star' : diff >= -0.5 ? 'star-half' : 'star-outline';
    items.push(<Ionicons key={i} name={name as any} size={18} />);
  }
  return <View style={{ flexDirection: 'row', gap: 2 }}>{items}</View>;
}
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const styles = StyleSheet.create({
  hero: { width: '100%', height: 300, resizeMode: 'cover' },
  content: { padding: 16, gap: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 22, fontWeight: '700', flex: 1, paddingRight: 12 },
  chip: { alignSelf: 'flex-start', backgroundColor: '#EAFBF0', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  chipText: { color: '#21A05E', fontWeight: '600' },
  price: { fontSize: 22, fontWeight: '700', marginTop: 6 },
  primaryBtn: { backgroundColor: '#5856D6', paddingVertical: 14, borderRadius: 14, alignItems: 'center', marginTop: 12, shadowColor: '#000', shadowOpacity: 0.15, shadowOffset: { width: 0, height: 6 }, shadowRadius: 10, elevation: 2 },
  primaryBtnText: { color: 'white', fontSize: 16, fontWeight: '700' },
  secondaryBtn: { backgroundColor: '#111', paddingVertical: 14, borderRadius: 14, alignItems: 'center', marginTop: 10 },
  secondaryBtnText: { color: 'white', fontSize: 16, fontWeight: '700' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
