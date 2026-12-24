import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme";

// Couverture de livre dessinée avec des vues (pas d'image à charger)
export default function Cover({ book, height = 150 }) {
  return (
    <View style={[styles.cover, { backgroundColor: book.color, height }]}>
      <View style={styles.bookmark} />
      <Text style={[styles.title, height > 200 && { fontSize: 28 }]} numberOfLines={4}>{book.title}</Text>
      <Text style={styles.author} numberOfLines={1}>{book.author}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cover: { borderRadius: 14, padding: 12, justifyContent: "space-between", overflow: "hidden" },
  bookmark: { position: "absolute", top: 0, left: 14, width: 18, height: 30, backgroundColor: colors.pink },
  title: { color: colors.white, fontSize: 17, fontWeight: "800", marginTop: 30 },
  author: { color: "rgba(255,255,255,0.9)", fontSize: 12, fontWeight: "600" },
});
