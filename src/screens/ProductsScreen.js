import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { View, Text, FlatList, TextInput, Pressable, ScrollView, ActivityIndicator, StyleSheet } from "react-native";
import { getProducts, toBook } from "../api";
import { useAuth } from "../AuthContext";
import { useCart } from "../CartContext";
import Cover from "../components/Cover";
import Button from "../components/Button";
import { colors, formatPrice } from "../theme";

export default function ProductsScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | succeeded | failed
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tous");

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setStatus("loading");
    try {
      setProducts((await getProducts()).map(toBook));
      setError(null);
      setStatus("succeeded");
    } catch (e) {
      setError(e.message);
      setStatus("failed");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerRight}>
          <Pressable onPress={() => navigation.navigate("Cart")}><Text style={styles.headerBtn}>Panier ({count})</Text></Pressable>
          <Pressable onPress={logout}><Text style={styles.headerBtn}>Quitter</Text></Pressable>
        </View>
      ),
    });
  }, [navigation, count, logout]);

  const categories = useMemo(() => ["Tous", ...new Set(products.map((p) => p.category))], [products]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) => (category === "Tous" || p.category === category) &&
        (p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q))
    );
  }, [products, query, category]);

  if (status === "loading") {
    return <View style={styles.center}><ActivityIndicator size="large" color={colors.purple} /><Text style={styles.muted}>Chargement du catalogue...</Text></View>;
  }
  if (status === "failed") {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Impossible de charger les livres</Text>
        <Text style={styles.muted}>{error}</Text>
        <Button title="Réessayer" onPress={() => load()} style={{ marginTop: 16 }} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={styles.list}
        refreshing={refreshing}
        onRefresh={() => load(true)}
        ListHeaderComponent={
          <View style={{ gap: 10, marginBottom: 6 }}>
            <Text style={styles.hello}>Bonjour, {user?.name}</Text>
            <TextInput style={styles.search} placeholder="Rechercher un titre ou un auteur" value={query} onChangeText={setQuery} />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
              {categories.map((c) => (
                <Pressable key={c} onPress={() => setCategory(c)} style={[styles.chip, c === category && styles.chipActive]}>
                  <Text style={[styles.chipText, c === category && { color: colors.white }]}>{c}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={<Text style={[styles.muted, { textAlign: "center", marginTop: 30 }]}>Aucun livre trouvé.</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate("Details", { product: item })}>
            <Cover book={item} />
            <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  list: { padding: 14, gap: 12 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 8, backgroundColor: colors.paper },
  muted: { color: colors.muted, textAlign: "center" },
  errorTitle: { color: colors.danger, fontWeight: "800", fontSize: 18 },
  headerRight: { flexDirection: "row", gap: 16 },
  headerBtn: { color: colors.white, fontWeight: "700" },
  hello: { color: colors.purple, fontWeight: "800", fontSize: 20 },
  search: { backgroundColor: colors.white, borderWidth: 3, borderColor: colors.purple, borderRadius: 99, paddingHorizontal: 16, paddingVertical: 8, color: colors.ink },
  chip: { borderWidth: 3, borderColor: colors.purple, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 4, backgroundColor: colors.white },
  chipActive: { backgroundColor: colors.purple },
  chipText: { color: colors.dark, fontWeight: "700" },
  card: { flex: 1, backgroundColor: colors.white, borderRadius: 20, padding: 8, borderWidth: 3, borderColor: colors.purple, marginBottom: 12 },
  cardTitle: { color: colors.dark, fontWeight: "800", marginTop: 8, minHeight: 38 },
  price: { color: colors.pink, fontWeight: "900", fontSize: 16, marginTop: 2 },
});
