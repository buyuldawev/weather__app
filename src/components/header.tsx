
import AntDesign from "@expo/vector-icons/AntDesign";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface IProps {
  variant: "title" | "subtitle";
  onMenuPress?: () => void;
}

const HeaderUi = ({ variant = "title", onMenuPress }: IProps) => {
  return (
    <View style={styles.header}>
      <Text style={variant === "title" ? styles.logo : styles.subtitle}>
        forecazt
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        onPress={onMenuPress}
        android_ripple={{ color: "#ffffff40" }}
      >
        <AntDesign name="bars" size={20} color="white" />
      </Pressable>
    </View>
  );
};

export default HeaderUi;

HeaderUi.displayName = "HeaderUI";

const styles = StyleSheet.create({
  header: {
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 17.5,
    marginTop: 30,
  },

  button: {
    width: 40,
    height: 40,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    overflow: "hidden",
  },

  buttonPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.95 }],
  },

  logo: {
    fontSize: 28,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 20,
    fontWeight: "normal",
  },
});
