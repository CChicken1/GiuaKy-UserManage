import { View, Text, StyleSheet } from "react-native";
import React from "react";
import UserList from "@/src/components/UserList";

const Home = () => {
    return (
        <View style={styles.container}>
            <UserList/>
        </View>)
}
export default Home;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A1F3D' },
});