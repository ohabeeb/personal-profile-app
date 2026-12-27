import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS, SPACING, TYPOGRAPHY } from "../constants/theme";

export default function InfoCard({ title, children }) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: COLORS.border,
  },

  heading: {
    fontSize: TYPOGRAPHY.heading,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
});
