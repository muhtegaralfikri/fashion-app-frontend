import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineLarge">Home Screen</Text>
      {/* PERBAIKAN: Gunakan objek untuk href pada rute dinamis */}
      <Link
        href={{
          pathname: "/detail/[id]",
          params: { id: '1' }
        }}
        asChild
      >
         <Button>Go to Detail Page 1</Button>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
