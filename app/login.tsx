import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { Link, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { loginUser } from '../services/api'; 
import AsyncStorage from '@react-native-async-storage/async-storage'; 
import GoogleLogo from '../components/icons/GoogleLogo';
import FacebookLogo from '../components/icons/FacebookLogo';
import CustomHeader from '../components/CustomHeader';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (text: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmail(text);
    setIsEmailValid(emailRegex.test(text));
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      const response = await loginUser({ email, password });
      await AsyncStorage.setItem('userToken', response.token);
      Alert.alert('Success', 'Login successful!');
      router.replace('/home');
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'An unknown error occurred';
      Alert.alert('Login Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <CustomHeader />
      <View style={styles.container}>
        <View style={styles.mainContent}>
            <Text variant="headlineLarge" style={styles.title}>
              Login
            </Text>
            <TextInput
              label="Email"
              value={email}
              onChangeText={validateEmail}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              mode="flat" 
              underlineColor="transparent" 
              activeUnderlineColor="#DB3022" 
              right={isEmailValid ? <TextInput.Icon icon="check-circle" color="green" /> : null}
            />
            <TextInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              secureTextEntry
              mode="flat"
              underlineColor="transparent"
              activeUnderlineColor="#DB3022"
            />
            <View style={styles.forgotContainer}>
              <Link href="/forgot-password" asChild>
                  <TouchableOpacity style={styles.forgotTouchable}>
                      <Text>Forgot your password?</Text>
                      <Ionicons name="arrow-forward" size={16} color="#DB3022" />
                  </TouchableOpacity>
              </Link>
            </View>
            <Button
              mode="contained"
              onPress={handleLogin}
              style={styles.button}
              loading={loading}
              disabled={loading}
              labelStyle={styles.buttonLabel}
            >
              LOGIN
            </Button>
        </View>
        <View style={styles.socialSection}>
            <Text style={styles.socialText}>Or login with social account</Text>
            <View style={styles.socialContainer}>
              <TouchableOpacity style={styles.socialButton}>
                  <GoogleLogo size={28} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                  <FacebookLogo size={28} />
              </TouchableOpacity>
            </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 0,
  },
  mainContent: {
    flex: 1,
  },
  socialSection: {
    paddingBottom: 20,
  },
  title: {
    marginBottom: 70,
    textAlign: 'left',
    fontWeight: 'bold',
    color: '#222222',
  },
  input: {
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1, 
    borderBottomColor: '#EAEAEA', 
  },
  button: {
    marginTop: 16,
    paddingVertical: 8,
    borderRadius: 25,
    elevation: 2,
    backgroundColor: '#DB3022',
  },
  buttonLabel: { color: '#FFFFFF', fontWeight: '500' },
  forgotContainer: { alignItems: 'flex-end', marginBottom: 16 },
  forgotTouchable: { flexDirection: 'row', alignItems: 'center' },
  socialText: { textAlign: 'center', marginBottom: 12 },
  socialContainer: { flexDirection: 'row', justifyContent: 'center' },
  socialButton: {
    width: 92,
    height: 64,
    borderRadius: 24,
    backgroundColor: '#FFFFFF', 
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
});
