import React from 'react';
import { TouchableOpacity, View, StyleSheet, Platform, StatusBar, SafeAreaView } from 'react-native';
import { Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface CustomHeaderProps {
  title?: string;
}

export default function CustomHeader({ title }: CustomHeaderProps) {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={28} color="#222222" />
        </TouchableOpacity>
        {title && <Text style={styles.title}>{title}</Text>}
        <View style={{ width: 10 }} /> 
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#F9F9F9', // warna background header
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    height: 100,
    position: 'relative',
  },
  backButton: {
    paddingHorizontal: 0,
    paddingVertical: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
  },
});
