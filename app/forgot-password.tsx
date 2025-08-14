import React, { useState } from 'react';
import { View, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { forgotPassword } from '../services/api'; 
import CustomHeader from '../components/CustomHeader';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (text: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmail(text);
    setIsEmailValid(emailRegex.test(text));
  };

  const handleSend = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email address.');
      return;
    }
    setLoading(true);
    try {
      const response = await forgotPassword({ email });
      Alert.alert(
        'Token Sent (Simulation)',
        'A reset token has been generated. You will now be redirected.',
        [
          { 
            text: 'OK', 
            onPress: () => router.push({
              pathname: '/reset-password',
              params: { token: response.reset_token } 
            }) 
          }
        ]
      );
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'An unknown error occurred';
      Alert.alert('Request Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <CustomHeader />
      <View style={styles.container}>
        <Text variant="headlineLarge" style={styles.title}>
          Forgot password
        </Text>
        <Text style={styles.subtitle}>
          Please, enter your email address. You will receive a link to create a new password via email.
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
        <Button
          mode="contained"
          onPress={handleSend}
          style={styles.button}
          loading={loading}
          disabled={loading}
          labelStyle={styles.buttonLabel}
        >
          SEND
        </Button>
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
  title: {
    marginBottom: 70,
    fontWeight: 'bold',
  },
  subtitle: {
    marginBottom: 16,
    fontSize: 14,
    lineHeight: 20,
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
  },
  buttonLabel: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
});