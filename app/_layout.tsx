import { Stack } from "expo-router";
import { Header } from "@react-navigation/elements";
import { ClerkProvider } from '@clerk/clerk-expo'
import {tokenCache} from '@clerk/clerk-expo/token-cache'


export default function RootLayout() {
  return( 
    <ClerkProvider>
  <Stack screenOptions={{ headerShown: false }}>
    <Stack.Screen name="index" />

  </Stack>
  </ClerkProvider>
);
}