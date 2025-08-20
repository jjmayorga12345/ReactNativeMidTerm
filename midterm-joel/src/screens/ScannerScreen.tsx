import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, Button, StyleSheet, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScannerStackParamList } from '../navigation/types';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';

type Props = NativeStackScreenProps<ScannerStackParamList, 'BarCode'>;

export default function ScannerScreen({ navigation }: Props) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const scannedRef = useRef(false);

  useEffect(() => {
    if (!permission) requestPermission();
  }, [permission, requestPermission]);

  useFocusEffect(
    useCallback(() => {
      scannedRef.current = false;
      setScanned(false);
      return () => {};
    }, [])
  );

  const resetScanner = useCallback(() => {
    scannedRef.current = false;
    setScanned(false);
  }, []);

  const onBarcodeScanned = ({ data }: BarcodeScanningResult) => {
    if (scannedRef.current) return;
    scannedRef.current = true;
    setScanned(true);
    navigation.navigate('ProductDetail', { productUrl: String(data) });
  };

  if (!permission) return <Text style={styles.center}>Requesting camera permission…</Text>;
  if (!permission.granted) return <Text style={styles.center}>No access to camera</Text>;

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={scannedRef.current ? undefined : onBarcodeScanned}
      />
      {scanned && <Button title="Tap to Scan Again" onPress={resetScanner} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end' },
  center: { flex: 1, textAlign: 'center', textAlignVertical: 'center' },
});
