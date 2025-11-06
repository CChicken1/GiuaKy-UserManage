import React, { useState } from 'react';
import { View, StyleSheet, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { router } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase';

const PRIMARY_COLOR = '#6C5CE7'; // Màu xanh hiện đại

const isValidEmail = (email: string) => {
    // Regex đơn giản kiểm tra cấu trúc cơ bản (chứa @ và .)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export default function Login() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [emailError, setEmailError] = useState('');

    const handleLogin = async () => {
        if (!email || !password) {
            alert('Vui lòng nhập email và mật khẩu.');
            return;
        }
        // Kiểm tra định dạng email
        if (!isValidEmail(email)) {
            setEmailError('Email không đúng định dạng. (Ví dụ: user@example.com)');
            return;
        } else {
            setEmailError(''); // Xóa lỗi nếu định dạng đúng
        }

        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            login();
            router.replace('/(drawer)/UserManage');
        } catch (error: any) {
            alert('Sai tài khoản hoặc mật khẩu. Vui lòng thử lại.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.container}>

                {/* Logo/Tiêu đề */}
                <Text style={styles.appTitle}>ADMIN MANAGE</Text>
                <Text style={styles.subTitle}>Vui Lòng Đăng Nhập </Text>

                {/* Form Input */}
                <View style={styles.formContainer}>
                    <TextInput
                        label="Email"
                        value={email}
                        onChangeText={(text) => {
                            setEmail(text);
                            // Xóa lỗi ngay khi người dùng bắt đầu nhập lại
                            if (emailError) setEmailError('');
                        }}
                        mode="flat"
                        style={styles.input}
                        activeUnderlineColor={PRIMARY_COLOR}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        error={!!emailError}
                    /> {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
                    <TextInput
                        label="Mật khẩu"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        mode="flat"
                        style={styles.input}
                        activeUnderlineColor={PRIMARY_COLOR}
                        right={
                            <TextInput.Icon
                                icon={showPassword ? 'eye-off' : 'eye'} // Chọn icon eye hoặc eye-off
                                onPress={() => setShowPassword(prev => !prev)} // Đảo ngược state
                                color="#666"
                            />
                        }
                    />

                    {/* Nút Đăng nhập */}
                    <Button
                        mode="contained"
                        onPress={handleLogin}
                        style={styles.loginButton}
                        contentStyle={styles.loginButtonContent}
                        labelStyle={styles.loginButtonLabel}
                        buttonColor={PRIMARY_COLOR}
                        loading={loading}
                        disabled={loading || !!emailError}
                    >
                        ĐĂNG NHẬP
                    </Button>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 30,
        backgroundColor: '#fff' // Nền trắng
    },
    appTitle: {
        fontSize: 32,
        fontWeight: '700',
        color: PRIMARY_COLOR,
        marginBottom: 8,
    },
    subTitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 40,
        textAlign: 'center',
    },
    errorText: {
        color: '#FF3B30', // Màu đỏ
        marginBottom: 12,
        fontSize: 12,
        marginLeft: 4,
    },
    formContainer: {
        width: '100%',
        maxWidth: 350, // Giới hạn chiều rộng cho đẹp hơn
    },
    input: {
        marginBottom: 8,
        backgroundColor: '#f5f5f5', // Màu nền input nhạt
        borderRadius: 8, // Góc bo tròn nhẹ
        height: 50,
        paddingHorizontal: 0, // Đảm bảo PaperTextInput căn chỉnh đúng
    },
    loginButton: {
        marginTop: 20,
        borderRadius: 10,
        height: 50,
        justifyContent: 'center',
    },
    loginButtonContent: {
        height: 50,
    },
    loginButtonLabel: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});