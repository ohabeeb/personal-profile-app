import { StyleSheet, Text, View, Image, Pressable } from "react-native";
import React from "react";
import { COLORS, SPACING } from "../constants/theme";

export default function ProfileHeader({ name, title, image, onChangeImage }) {
  return (
    <View style={styles.profile}>
      <Pressable>
        <Image
          source={{ uri: image || "https://i.pravatar.cc/300" }}
          style={styles.avatar}
        />
      </Pressable>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.title}>{title}</Text>

      <Pressable onPress={onChangeImage}>
        <Text style={styles.changePhoto}>Change Profile Photo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  profile: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    padding: SPACING.lg,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: COLORS.border,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 15,
  },

  title: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 5,
  },
  changePhoto: {
    color: "#2563EB",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 12,
  },
});
