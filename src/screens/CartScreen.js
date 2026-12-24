import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { useCart } from "../CartContext";
import Cover from "../components/Cover";
import Button from "../components/Button";
import { colors, formatPrice } from "../theme";

export default function CartScreen({ navigation }) {
  const { items, total, add, decrease, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>Votre panier est vide</Text>
        <Text style={styles.muted}>Ajoutez un livre depuis le catalogue.</Text>
        <Button title="Voir le catalogue" onPress={() => navigation.navigate("Products")} style={{ marginTop: 16 }} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={items}
        keyExtractor={(l) => l.product.id}
        contentContainerStyle={{ padding: 14, gap: 12 }}
        renderItem={({ item: { product, qty } }) => (
          <View style={styles.row}>
            <View style={{ width: 64 }}><Cover book={product} height={84} /></View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
              <Text style={styles.muted}>{formatPrice(product.price)}</Text>
              <View style={styles.qty}>
                <Pressable style={styles.qtyBtn} onPress={() => decrease(product.id)}><Text style={styles.qtyText}>-</Text></Pressable>
                <Text style={styles.qtyNum}>{qty}</Text>
                <Pressable style={styles.qtyBtn} onPress={() => add(product)}><Text style={styles.qtyText}>+</Text></Pressable>
              </View>
            </View>
            <View style={{ alignItems: "flex-end", justifyContent: "space-between" }}>
              <Text style={styles.line}>{formatPrice(product.price * qty)}</Text>
              <Pressable onPress={() => remove(product.id)}><Text style={styles.remove}>Retirer</Text></Pressable>
            </View>
          </View>
        )}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>{formatPrice(total)}</Text>
        </View>
        <Button title="Vider le panier" variant="outline" onPress={clear} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 6, backgroundColor: colors.paper },
  emptyTitle: { color: colors.purple, fontSize: 22, fontWeight: "900" },
  muted: { color: colors.muted },
  row: { flexDirection: "row", gap: 12, backgroundColor: colors.white, borderRadius: 18, padding: 10, borderWidth: 3, borderColor: colors.lilac },
  title: { color: colors.dark, fontWeight: "800", fontSize: 15 },
  qty: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 4 },
  qtyBtn: { width: 30, height: 30, borderRadius: 15, borderWidth: 3, borderColor: colors.purple, alignItems: "center", justifyContent: "center" },
  qtyText: { color: colors.purple, fontWeight: "900", fontSize: 16, lineHeight: 18 },
  qtyNum: { fontWeight: "800", color: colors.ink },
  line: { color: colors.pink, fontWeight: "900" },
  remove: { color: colors.danger, fontWeight: "700", textDecorationLine: "underline" },
  footer: { padding: 16, gap: 12, borderTopWidth: 3, borderColor: colors.lilac, backgroundColor: colors.white },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  totalLabel: { color: colors.dark, fontWeight: "700", fontSize: 16 },
  total: { color: colors.pink, fontWeight: "900", fontSize: 26 },
});
