import { COLORS } from "@/constants/colors";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

type SelectionCardProps = {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  selected: boolean;
  onPress: () => void;
};

export default function SelectionCard({
  title,
  subtitle,
  icon,
  selected,
  onPress,
}: SelectionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected && styles.selectedCard,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Ionicons
        name={icon}
        size={32}
        color={selected ? COLORS.accent : COLORS.textSecondary}
      />
      {selected && (
        <View style={styles.checkMarkIcon}>
          <Ionicons
            name="checkmark-done-outline"
            size={14}
            color={COLORS.accent}
          />
        </View>
      )}
      <Text
        style={[
          styles.cardTitle,
          { color: selected ? COLORS.textPrimary : COLORS.textSecondary },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          styles.cardSubtitle,
          { color: selected ? COLORS.textPrimary : COLORS.textSecondary },
        ]}
      >
        {subtitle}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  selectedCard: {
    borderColor: COLORS.accent,
  },
  card: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.textSecondary,
    flex: 1,
    position: "relative",
  },
  cardTitle: {
    color: COLORS.textSecondary,
    fontSize: 18,
    fontWeight: "bold",
  },
  cardSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 10,
  },
  checkMarkIcon: {
    position: "absolute",
    top: 8,
    right: 8,
    padding: 4,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceElevated,
  },
});
