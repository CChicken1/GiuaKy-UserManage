import React from 'react';
import { Drawer } from 'expo-router/drawer';
import { useAuth } from '../../context/AuthContext';
import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';

export default function DrawerLayout() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logout();
      router.replace('/login');
    } catch (error) {
      console.error('Lỗi đăng xuất:', error);
    }
  };

  return (
    <Drawer
      screenOptions={{
        headerStyle: { backgroundColor: '#6C5CE7' },
        headerTintColor: 'white',
        drawerActiveTintColor: '#31a6ea',
      }}
      drawerContent={(drawerProps) => (
        <DrawerContentScrollView {...drawerProps}>
          <DrawerItemList {...drawerProps} />
          <DrawerItem
            label="Đăng xuất"
            labelStyle={{ color: 'red' }}
            onPress={handleLogout}
            icon={({ color, size }) => (
              <></> 
            )}
          />
        </DrawerContentScrollView>
      )}
    >
      <Drawer.Screen name="UserManage" options={{ title: 'Quản lý người dùng' }} />
      <Drawer.Screen name="About" options={{ title: 'Giới thiệu' }} />
    </Drawer>
  );
}
