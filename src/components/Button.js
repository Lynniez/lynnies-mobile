import { Pressable, Text, StyleSheet } from "react-native";
import { colors } from "../theme";

export default function Button({ title, onPress, disabled, variant = "primary", style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn, variant === "outline" && styles.outline, disabled && styles.disabled, pressed && { opacity: 0.8 }, style,
      ]}
    >
      <Text style={[styles.text, variant === "outline" && { color: colors.purple }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: colors.pink, borderRadius: 99, paddingVertical: 12, paddingHorizontal: 20, alignItems: "center", borderWidth: 3, borderColor: colors.pink },
  outline: { backgroundColor: colors.white, borderColor: colors.purple },
  disabled: { backgroundColor: colors.lilac, borderColor: colors.lilac },
  text: { color: colors.white, fontWeight: "800", fontSize: 15 },
});
