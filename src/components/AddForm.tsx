import React, { useState } from 'react';
import { View, Image, Alert, Text, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker'; 
import { Button, TextInput } from 'react-native-paper';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

type Props = {
    onClose: () => void;
    onAdded: () => void;
};

const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const AddUserForm: React.FC<Props> = ({ onClose, onAdded }) => {
    const [newUser, setNewUser] = useState({
        username: '',
        email: '',
        password: '',
        image: '',
        localImage: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<any>({}); 
    
    const pickImage = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert('Lỗi quyền truy cập', 'Bạn cần cấp quyền truy cập thư viện ảnh để chọn ảnh đại diện.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            base64: true,
            quality: 0.5,
        });

        if (result.canceled) return;

        const base64Data = result.assets[0].base64;
        setNewUser(prev => ({
            ...prev,
            localImage: result.assets[0].uri,
            // Thêm định dạng Base64 để lưu vào Firestore (hoặc Backend)
            image: `data:image/jpeg;base64,${base64Data}`, 
        }));
    };

    const validateForm = () => {
        const newErrors: any = {};
        const errorTextStyle = { color: 'red', marginBottom: 8, fontSize: 12 };

        if (!newUser.username) newErrors.username = 'Tên người dùng là bắt buộc.';
        
        if (!newUser.email) {
            newErrors.email = 'Email là bắt buộc.';
        } else if (!isValidEmail(newUser.email)) {
            newErrors.email = 'Email không đúng định dạng.';
        }
        
        if (!newUser.password) {
            newErrors.password = 'Mật khẩu là bắt buộc.';
        } else if (newUser.password.length < 6) {
            newErrors.password = 'Mật khẩu phải ít nhất 6 ký tự.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
        
    const handleAddUser = async () => {
        if (!validateForm()) return; 

        try {
            await addDoc(collection(db, 'users'), {
                username: newUser.username,
                email: newUser.email,
                password: newUser.password, 
                image: newUser.image,
            });
            setNewUser({ username: '', email: '', password: '', image: '', localImage: '' });
            onAdded();
            onClose();
            Alert.alert('Thành công', 'Đã thêm người dùng mới vào hệ thống!');
        } catch (error) {
            console.error('Lỗi khi thêm user:', error);
            Alert.alert('Thêm người dùng thất bại', 'Đã xảy ra lỗi khi thêm dữ liệu.');
        }
    };
    
    const errorTextStyle = { color: 'red', marginBottom: 8, fontSize: 12 };

    return (
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
            
            {/*Tên người dùng */}
            <TextInput
                label="Tên người dùng"
                value={newUser.username}
                onChangeText={text => {
                    setNewUser({ ...newUser, username: text });
                    if (errors.username) setErrors({ ...errors, username: '' });
                }}
                style={{ marginBottom: 10 }}
                mode="outlined"
                error={!!errors.username}
            />
            {errors.username && <Text style={errorTextStyle}>{errors.username}</Text>}

            {/* Email */}
            <TextInput
                label="Email"
                value={newUser.email}
                onChangeText={text => {
                    setNewUser({ ...newUser, email: text });
                    if (errors.email) setErrors({ ...errors, email: '' });
                }}
                style={{ marginBottom: 10 }}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                error={!!errors.email}
            />
            {errors.email && <Text style={errorTextStyle}>{errors.email}</Text>}
            
            {/* Mật khẩu */}
            <TextInput
                label="Mật khẩu"
                value={newUser.password}
                onChangeText={text => {
                    setNewUser({ ...newUser, password: text });
                    if (errors.password) setErrors({ ...errors, password: '' });
                }}
                style={{ marginBottom: 10 }}
                secureTextEntry={!showPassword}
                mode="outlined"
                error={!!errors.password}
                right={
                    <TextInput.Icon
                        icon={showPassword ? 'eye-off' : 'eye'} 
                        onPress={() => setShowPassword(prev => !prev)} 
                        color="#666"
                    />
                }
            />
            {errors.password && <Text style={errorTextStyle}>{errors.password}</Text>}

            <Button onPress={pickImage} mode="outlined" icon="camera" style={{ marginVertical: 10 }}>
                Chọn ảnh đại diện
            </Button>
            {newUser.localImage ? (
                <Image
                    source={{ uri: newUser.localImage }}
                    style={{ width: 80, height: 80, borderRadius: 40, marginBottom: 10, alignSelf: 'center' }}
                />
            ) : null}

            <Button mode="contained" onPress={handleAddUser} style={{ marginTop: 20 }}>
                THÊM NGƯỜI DÙNG
            </Button>
        </ScrollView>
    );
};

export default AddUserForm;