
import HeaderUi from "@/components/header";
import HeroUi from "@/components/hero";
import { ScrollView, StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { baseStyles } from "./_base";

export default function HomeScreen() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <HeaderUi variant="title" />

      <ScrollView style={[styles.content, baseStyles.container]}>
        <HeroUi />
      </ScrollView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    marginBottom:  30,
  },

  box: {
    width: "100%",
    height: 100,
    backgroundColor: "blue",
    marginTop: 20,
  },
});
