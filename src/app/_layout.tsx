import React from "react";
import { Stack, Redirect } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { PaperProvider } from "react-native-paper";

function ProtectedRoutes() {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Redirect href="/login" />;
  }

  // ✅ Sau khi login, điều hướng đến group (drawer)
  return <Redirect href="/(drawer)/UserManage" />;
}

export default function RootLayout() {
  return (
    <PaperProvider>
      <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
        <Stack.Screen name="protected" options={{ headerShown: false }} />
      </Stack>
      <ProtectedRoutes />
    </AuthProvider>
    </PaperProvider>
    
  );
}
