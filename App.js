import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "./src/AuthContext";
import { CartProvider } from "./src/CartContext";
import LoginScreen from "./src/screens/LoginScreen";
import ProductsScreen from "./src/screens/ProductsScreen";
import DetailsScreen from "./src/screens/DetailsScreen";
import CartScreen from "./src/screens/CartScreen";
import { colors } from "./src/theme";

const Stack = createNativeStackNavigator();

function Root() {
  const { token, ready } = useAuth();

  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.dark }}>
        <ActivityIndicator size="large" color={colors.pink} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.dark },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: "800" },
        }}
      >
        {token ? (
          <>
            <Stack.Screen name="Products" component={ProductsScreen} options={{ title: "Lynnies BookShop" }} />
            <Stack.Screen name="Details" component={DetailsScreen} options={{ title: "Détails du livre" }} />
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: "Panier" }} />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <CartProvider>
          <StatusBar style="light" />
          <Root />
        </CartProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
