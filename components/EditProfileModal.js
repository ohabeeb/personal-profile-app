import {
  StyleSheet,
  Text,
  View,
  Modal,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import { COLORS, SPACING } from "../constants/theme";

export default function EditProfleModel({ visible, profile, onClose, onSave }) {
  const [form, setForm] = useState(profile);

  useEffect(() => {
    if (visible) {
      setForm(profile);
    }
  }, [visible, profile]);

  const handleChange = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const validateForm = () => {
    if (!form.name.trim()) {
      alert("Full name is required");
      return false;
    }
    if (!form.email.trim()) {
      alert("Email address is required");
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email)) {
      alert("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!validateForm()) return;
    onSave(form);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.modal}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.heading}>Edit Profile</Text>

            {[
              { label: "Full Name", field: "name" },
              { label: "Professional Title", field: "title" },
              { label: "Email Address", field: "email" },
              { label: "Location", field: "location" },
            ].map((item) => (
              <View key={item.field} style={styles.inputGroup}>
                <Text style={styles.label}>{item.label}</Text>
                <TextInput
                  style={styles.input}
                  value={form[item.field]}
                  onChangeText={(value) => handleChange(item.field, value)}
                  placeholder={`Enter ${item.label}`}
                  autoCapitalize="none"
                />
              </View>
            ))}
            <Pressable style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>Save Changes</Text>
            </Pressable>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: SPACING.md,
  },

  modal: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    maxHeight: "85%",
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: SPACING.lg,
    color: COLORS.text,
  },

  inputGroup: {
    marginBottom: SPACING.md,
  },

  label: {
    fontSize: 14,
    marginBottom: SPACING.xs,
    color: COLORS.text,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: COLORS.text,
  },

  saveButton: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: SPACING.md,
  },

  saveText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  cancelButton: {
    padding: 14,
    alignItems: "center",
  },

  cancelText: {
    color: COLORS.secondaryText,
  },
});
