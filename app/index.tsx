import React, { useState } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, SafeAreaView } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper'; 
import { useRouter } from 'expo-router'; 
import { registerUser } from '../services/api'; 
import { Ionicons } from '@expo/vector-icons';
import GoogleLogo from '../components/icons/GoogleLogo';
import FacebookLogo from '../components/icons/FacebookLogo';
import CustomHeader from '../components/CustomHeader';

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isNameValid, setIsNameValid] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (text: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmail(text);
    setIsEmailValid(emailRegex.test(text));
  };

  const validateName = (text: string) => {
    setName(text);
    setIsNameValid(text.length > 0);
  };

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      const response = await registerUser({ name, email, password });
      Alert.alert('Success', response.message);
      router.push('/login'); 
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'An unknown error occurred';
      Alert.alert('Registration Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <CustomHeader />
      <View style={styles.container}>
        {/* PERBAIKAN: Bungkus form utama dalam satu View */}
        <View style={styles.mainContent}>
            <Text variant="headlineLarge" style={styles.title}>
              Sign up
            </Text>
            <TextInput
              label="Name"
              value={name}
              onChangeText={validateName}
              style={styles.input}
              mode="flat"
              underlineColor="transparent"
              activeUnderlineColor="#DB3022"
              right={isNameValid ? <TextInput.Icon icon="check-circle" color="green" /> : null}
            />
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
            <TouchableOpacity onPress={() => router.push('/login')} style={styles.loginTouchable}>
                <Text>Already have an account?</Text>
                <Ionicons name="arrow-forward" size={16} color="#DB3022" />
            </TouchableOpacity>
            <Button
              mode="contained"
              onPress={handleRegister}
              style={styles.button}
              loading={loading}
              disabled={loading}
              labelStyle={styles.buttonLabel}
            >
              SIGN UP
            </Button>
        </View>

        {/* PERBAIKAN: Bungkus bagian sosial dalam View terpisah */}
        <View style={styles.socialSection}>
            <Text style={styles.socialText}>Or sign up with social account</Text>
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
    flex: 1, // Biarkan konten ini mengisi ruang yang tersedia
  },
  socialSection: {
    paddingBottom: 20, // Beri jarak dari bawah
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
    marginTop: 24,
    paddingVertical: 8,
    borderRadius: 25,
    elevation: 2,
    backgroundColor: '#DB3022',
  },
  buttonLabel: { color: '#FFFFFF', fontWeight: '500' },
  loginTouchable: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'flex-end',
    marginTop: 16,
  },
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