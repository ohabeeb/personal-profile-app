import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS, SPACING, TYPOGRAPHY } from "../constants/theme";

export default function ContactInfo({ label, value }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: TYPOGRAPHY.heading,
    color: COLORS.secondaryText,
    marginBottom: 4,
  },
  value: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: "500",
    color: COLORS.text,
  },
});
