import React, { useState, useEffect } from "react";
import { Text, ScrollView, StyleSheet, Alert, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ProfileHeader,
  InfoCard,
  EditProfileModal,
  ContactInfo,
  ActionButton,
} from "./components";
import { SPACING } from "./constants/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { File, Paths } from "expo-file-system";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [profile, setProfile] = useState({
    name: "John Ben",
    title: "Mobile Developer",
    email: "jben@yahoo.com",
    location: "Nigeria",
    phoneNumber: "+234800000001",
    image: "https://i.pravatar.cc/300",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedProfile = await AsyncStorage.getItem("user_profile");

        if (savedProfile) {
          setProfile(JSON.parse(savedProfile));
        }
      } catch (errr) {
        console.log("Error loading profile", errr);
      }
    };
    loadProfile();
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const saveProfile = async () => {
      try {
        await AsyncStorage.setItem("user_profile", JSON.stringify(profile));
      } catch (error) {
        console.log("Error saving profile:", error);
      }
    };

    saveProfile();
  }, [profile, isLoaded]);

  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow access to your photo Library",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) return;

      const selectedImage = result.assets[0];

      const extension = selectedImage.fileName?.split(".").pop() || "jpg";

      const source = new File(selectedImage.uri);

      const destination = new File(
        Paths.document,
        `profile-photo-${Date.now()}.${extension}`,
      );

      await source.copy(destination);

      setProfile((previous) => ({ ...previous, image: destination.uri }));

      Alert.alert("Success", "Profile photograph updated.");
    } catch (error) {
      console.log("Image selection error:", error);

      Alert.alert("Error", "Unable to save the selected photograph.");
    }
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <ProfileHeader
          name={profile.name}
          title={profile.title}
          image={profile.image}
          onChangeImage={pickImage}
        />
        <InfoCard
          title={"About Me"}
          children={
            <Text style={styles.description}>
              I'm a mobile developer, I build modern applications using React
              Native and Expo.
            </Text>
          }
        />
        <InfoCard title={"Contact Information"}>
          <ContactInfo label={"Email"} value={profile.email} />
          <ContactInfo label={"Location"} value={profile.location} />
          <ContactInfo label={"Phone"} value={profile.phoneNumber} />
        </InfoCard>

        <View style={{ paddingHorizontal: 15, paddingBottom: 30 }}>
          <ActionButton
            title={"Edit Profile"}
            onPress={() => setModalVisible(true)}
          />
          <ActionButton
            title={"Contact Me"}
            variant="secondary"
            onPress={() => Alert.alert("Contact", "Contact Me sellected")}
          />
        </View>
      </ScrollView>
      <EditProfileModal
        visible={modalVisible}
        profile={profile}
        onClose={() => setModalVisible(false)}
        onSave={setProfile}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    marginTop: SPACING.lg,
  },

  description: {
    fontSize: 15,
    color: "#4B5563",
    lineHeight: 24,
  },
});
