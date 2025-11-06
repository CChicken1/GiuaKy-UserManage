import * as React from 'react';
import { Appbar } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { router } from 'expo-router';

const Header = () => {
    const { logout } = useAuth();

    return (
        <Appbar.Header style={{ backgroundColor: '#31a6ea' }}>
            <Appbar.Action
                icon="logout"
                color="white"
                onPress={() => {
                    logout();
                    router.replace('/login');
                }}
            />
        </Appbar.Header>
    );
};

export default Header;
