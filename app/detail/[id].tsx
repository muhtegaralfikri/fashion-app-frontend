
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Stack, useLocalSearchParams } from 'expo-router';

export default function DetailScreen() {
  const { id } = useLocalSearchParams(); // Mengambil 'id' dari URL

  return (
    <>
      <Stack.Screen options={{ title: `Detail Produk #${id}` }} />
      <View style={styles.container}>
        <Text variant="headlineLarge">Detail for Product: {id}</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
