import { useState } from "react";
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../AuthContext";
import Button from "../components/Button";
import { colors } from "../theme";

export default function LoginScreen() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submit = async () => {
    setLoading(true);
    setError(null);
    try {
      if (mode === "login") await login(email.trim(), password);
      else await register(name.trim(), email.trim(), password);
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.brand}>Lynnies BookShop</Text>
          <Text style={styles.subtitle}>{mode === "login" ? "Connectez-vous pour continuer" : "Créez votre compte"}</Text>

          <View style={styles.card}>
            {mode === "register" && (
              <TextInput style={styles.input} placeholder="Nom" value={name} onChangeText={setName} autoCapitalize="words" />
            )}
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail}
              keyboardType="email-address" autoCapitalize="none" autoCorrect={false} />
            <TextInput style={styles.input} placeholder="Mot de passe (6 caractères minimum)" value={password}
              onChangeText={setPassword} secureTextEntry />
            {error && <Text style={styles.error}>{error}</Text>}
            {loading ? (
              <ActivityIndicator color={colors.purple} size="large" />
            ) : (
              <Button title={mode === "login" ? "Se connecter" : "S'inscrire"} onPress={submit} />
            )}
            <Text style={styles.switch} onPress={() => { setError(null); setMode(mode === "login" ? "register" : "login"); }}>
              {mode === "login" ? "Pas encore de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.dark },
  content: { flexGrow: 1, justifyContent: "center", padding: 24 },
  brand: { color: colors.white, fontSize: 36, fontWeight: "900", textAlign: "center", textShadowColor: colors.pink, textShadowOffset: { width: 3, height: 3 }, textShadowRadius: 0 },
  subtitle: { color: colors.soft, textAlign: "center", marginTop: 8, marginBottom: 24, fontWeight: "600" },
  card: { backgroundColor: colors.paper, borderRadius: 26, padding: 20, gap: 14, borderWidth: 4, borderColor: colors.purple },
  input: { backgroundColor: colors.white, borderWidth: 3, borderColor: colors.purple, borderRadius: 99, paddingHorizontal: 18, paddingVertical: 10, fontSize: 15, color: colors.ink },
  error: { color: colors.danger, fontWeight: "700", textAlign: "center" },
  switch: { color: colors.purple, fontWeight: "700", textAlign: "center", textDecorationLine: "underline", paddingVertical: 4 },
});
