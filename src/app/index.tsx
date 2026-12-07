import HeaderUi from "@/components/header";
import HeroUi from "@/components/hero";
import WeatherUi from "@/components/weather";
import { BlurView } from "expo-blur";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { baseStyles } from "./_base";

export default function HomeScreen() {
  console.log(Platform);

  return (

    <GestureHandlerRootView style={styles.root}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <HeaderUi variant="title" />

        <ScrollView
          style={[styles.content, baseStyles.container]}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <HeroUi />
          <WeatherUi />
        </ScrollView>

        <View>
          <BlurView intensity={25} style={styles.searchBar}>
            <TextInput
              style={styles.input}
              placeholder="Search..."
              placeholderTextColor="#888"
            />
          </BlurView>
        </View>
      </KeyboardAvoidingView>
    </GestureHandlerRootView>

  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fff",
  },

  content: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 100,
  },

  searchBar: {
    position: "absolute",
    bottom: 15,
    alignSelf: "center",
    width: "75%",
    height: 55,
    borderRadius: 35,
    overflow: "hidden",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ffffff30",
  },

  input: {
    width: "100%",
    height: "100%",
    paddingHorizontal: 20,
    color: "#000",
  },
});
