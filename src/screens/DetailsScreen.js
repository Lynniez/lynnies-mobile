import { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useCart } from "../CartContext";
import Cover from "../components/Cover";
import Button from "../components/Button";
import { colors, formatPrice } from "../theme";

export default function DetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const { add, items } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = items.find((l) => l.product.id === product.id)?.qty ?? 0;
  const outOfStock = product.stock === 0;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Cover book={product} height={260} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.meta}>{product.author || "Auteur inconnu"}  |  {product.category}</Text>
      <Text style={styles.price}>{formatPrice(product.price)}</Text>
      <Text style={[styles.stock, outOfStock && { color: colors.danger }]}>
        {outOfStock ? "Rupture de stock" : product.stock != null ? `${product.stock} en stock` : "Disponible"}
      </Text>
      <Text style={styles.blurb}>{product.blurb || "Aucune description."}</Text>

      <Button
        title={outOfStock ? "Rupture de stock" : "Ajouter au panier"}
        disabled={outOfStock}
        onPress={() => { add(product); setAdded(true); }}
      />
      {(added || inCart > 0) && (
        <View style={{ gap: 10 }}>
          <Text style={styles.added}>Dans votre panier : {inCart}</Text>
          <Button title="Voir le panier" variant="outline" onPress={() => navigation.navigate("Cart")} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 18, gap: 10 },
  title: { color: colors.dark, fontSize: 28, fontWeight: "900", marginTop: 8 },
  meta: { color: colors.muted, fontWeight: "600" },
  price: { color: colors.pink, fontSize: 26, fontWeight: "900" },
  stock: { color: colors.purple, fontWeight: "700" },
  blurb: { color: colors.ink, lineHeight: 22, marginBottom: 8 },
  added: { color: colors.purple, fontWeight: "800", textAlign: "center", marginTop: 6 },
});
