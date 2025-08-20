import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { Product } from '../navigation/types';

export default function ProductCard({ item, onPress, right }: { item: Product; onPress?: () => void; right?: React.ReactNode; }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{ flexDirection: 'row', padding: 12, gap: 12, alignItems: 'center', backgroundColor: 'white', borderRadius: 12, marginHorizontal: 12, marginVertical: 6, elevation: 1 }}
    >
      <Image source={{ uri: item.image }} style={{ width: 72, height: 72, borderRadius: 8 }} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '600' }} numberOfLines={1}>{item.title}</Text>
        <Text style={{ fontSize: 14, opacity: 0.7 }}>${item.price}</Text>
      </View>
      {right}
    </TouchableOpacity>
  );
}
