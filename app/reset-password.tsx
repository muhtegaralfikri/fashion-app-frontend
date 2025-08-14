import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { resetPassword } from '../services/api';
import CustomHeader from '../components/CustomHeader';

export default function ResetPasswordScreen() {
    const router = useRouter();
    const { token: urlToken } = useLocalSearchParams<{ token?: string }>();
    const [token, setToken] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
      if (urlToken) {
        setToken(urlToken);
      }
    }, [urlToken]);

    const handleReset = async () => {
        const currentToken = token || urlToken;
        if (!currentToken || !newPassword) {
            Alert.alert('Error', 'Token is missing or new password is not provided.');
            return;
        }
        setLoading(true);
        try {
            const response = await resetPassword({ token: currentToken, new_password: newPassword });
            Alert.alert('Success', response.message, [
                { text: 'OK', onPress: () => router.replace('/login') } 
            ]);
        } catch (error: any) {
            const errorMessage = error.response?.data?.error || 'An unknown error occurred';
            Alert.alert('Reset Failed', errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <CustomHeader />
            <View style={styles.container}>
                <Text variant="headlineLarge" style={styles.title}>
                    Reset Password
                </Text>
                <TextInput
                    label="New Password"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    style={styles.input}
                    secureTextEntry
                    mode="flat"
                    underlineColor="transparent"
                    activeUnderlineColor="#DB3022"
                />
                <Button
                    mode="contained"
                    onPress={handleReset}
                    style={styles.button}
                    loading={loading}
                    disabled={loading}
                    labelStyle={styles.buttonLabel}
                >
                    RESET PASSWORD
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
    },
    title: {
        marginTop: 24,
        marginBottom: 24,
        fontWeight: 'bold',
    },
    input: {
        marginBottom: 16,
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
