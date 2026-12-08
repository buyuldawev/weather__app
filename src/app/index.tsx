import HeaderUi from "@/components/header";
import HeroUi from "@/components/hero";
import WeatherUi from "@/components/weather";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { BlurView } from "expo-blur";
import { useCallback, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, RefreshControl, ScrollView, StyleSheet, TextInput, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { baseStyles } from "./_base";

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      // API ma'lumotlarini qayta yuklash
      await new Promise((resolve) => setTimeout(resolve, 1500));
    } finally {
      setRefreshing(false);
    }
  }, []);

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
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#295FB5"
              colors={["#295FB5"]}
            />
          }
        >
          <HeroUi />
          <HeroUi />
          <WeatherUi />
        </ScrollView>

        <View>
          <BlurView intensity={25} tint="systemUltraThinMaterial" style={styles.searchBar}>
            <TextInput
              style={styles.input}
              placeholder="Search..."
              placeholderTextColor="#888"
            />
            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => { }}
              android_ripple={{ color: "#ffffff40" }}
            >
              <MaterialIcons name="location-pin" size={24} color="white" />
            </Pressable>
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
    flexDirection: "row",
    padding: 5,
    paddingRight: 7.5, 
    alignItems: "center",
  },

  input: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 20,
    color: "#000",
  },

  button: {
    width: 40,
    height: 40,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 50,
    overflow: "hidden",
  },

  buttonPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.95 }],
  },
});
