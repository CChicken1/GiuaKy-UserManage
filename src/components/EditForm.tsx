import React, { useState, useEffect } from 'react';
import { View, Image, Alert, Text, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Button, TextInput } from 'react-native-paper';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

type Props = {
  user: any; // user đang edit
  onClose: () => void;
  onUpdated: () => void;
};

const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const EditUserForm: React.FC<Props> = ({ user, onClose, onUpdated }) => {
  const [editUser, setEditUser] = useState({
    username: '',
    email: '',
    password: '',
    image: '',
    localImage: '',
  });
  const [showPassword, setShowPassword] = useState(false); 
  const [errors, setErrors] = useState<any>({}); 

  useEffect(() => {
    if (user) {
      setEditUser({
        username: user.username,
        email: user.email,
        password: user.password, 
        image: user.image || '',
        localImage: user.image || '',
      });
      setErrors({});
    }
  }, [user]);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Bạn cần cấp quyền truy cập thư viện ảnh');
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
    setEditUser(prev => ({
      ...prev,
      localImage: result.assets[0].uri,
      image: `data:image/jpeg;base64,${base64Data}`,
    }));
  };

  const validateForm = () => {
    const newErrors: any = {};

    if (!editUser.username) newErrors.username = 'Tên người dùng là bắt buộc.';
    
    if (!editUser.email) {
        newErrors.email = 'Email là bắt buộc.';
    } else if (!isValidEmail(editUser.email)) {
        newErrors.email = 'Email không đúng định dạng.';
    }
    
    if (!editUser.password) {
        newErrors.password = 'Mật khẩu là bắt buộc.';
    } else if (editUser.password.length < 6) {
        newErrors.password = 'Mật khẩu phải ít nhất 6 ký tự.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleUpdateUser = async () => {
    if (!validateForm()) return; 

    try {
      await setDoc(doc(db, 'users', user.id), {
        username: editUser.username,
        email: editUser.email,
        password: editUser.password, 
        image: editUser.image,
      });
      onUpdated();
      onClose();
      Alert.alert('Thành công', `Đã cập nhật thông tin người dùng ${editUser.username}!`);
    } catch (error) {
      console.error('Lỗi khi cập nhật user:', error);
      Alert.alert('Cập nhật thất bại', 'Đã xảy ra lỗi khi cập nhật dữ liệu.');
    }
  };

  const errorTextStyle = { color: 'red', marginBottom: 8, fontSize: 12 };

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
      
      {/* 1. Tên người dùng */}
      <TextInput
        label="Tên người dùng"
        value={editUser.username}
        onChangeText={text => {
            setEditUser({ ...editUser, username: text });
            if (errors.username) setErrors({ ...errors, username: '' });
        }}
        style={{ marginBottom: 10 }}
        mode="outlined"
        error={!!errors.username}
      />
      {errors.username && <Text style={errorTextStyle}>{errors.username}</Text>} 

      {/* 2. Email */}
      <TextInput
        label="Email"
        value={editUser.email}
        onChangeText={text => {
            setEditUser({ ...editUser, email: text });
            if (errors.email) setErrors({ ...errors, email: '' });
        }}
        style={{ marginBottom: 10 }}
        mode="outlined"
        keyboardType="email-address"
        autoCapitalize="none"
        error={!!errors.email}
      />
      {errors.email && <Text style={errorTextStyle}>{errors.email}</Text>}
      
      {/* 3. Mật khẩu (Có Icon Xem/Ẩn) */}
      <TextInput
        label="Mật khẩu"
        value={editUser.password}
        onChangeText={text => {
            setEditUser({ ...editUser, password: text });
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
      {/* ➡️ SỬA LỖI: Đã đảm bảo chuỗi văn bản được bọc trong <Text> */}
      {errors.password && <Text style={errorTextStyle}>{errors.password}</Text>}

      {/* 4. Chọn ảnh */}
      <Button onPress={pickImage} mode="outlined" icon="camera" style={{ marginVertical: 10 }}>
        Chọn ảnh mới
      </Button>
      {editUser.localImage ? (
        <Image
          source={{ uri: editUser.localImage }}
          style={{ width: 80, height: 80, borderRadius: 40, alignSelf: 'center', marginBottom: 10 }}
        />
      ) : null}

      <Button mode="contained" onPress={handleUpdateUser}>
        Cập nhật
      </Button>
    </ScrollView>
  );
};

export default EditUserForm;