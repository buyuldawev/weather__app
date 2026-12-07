import { baseStyles } from "@/app/_base"
import { Image, ScrollView, StyleSheet, Text, View } from "react-native"

const HeroUi = () => {
    return (
        <View style={{...baseStyles.section}}>
            <View style={{ ...styles.hero }}>
                <View style={{ gap: 5 }}>
                    <Text style={{ ...baseStyles.subtitle, color: "#FFFFFF" }}>Yogyakarta</Text>
                    <Text style={{ ...baseStyles.text, color: "#FFFFFF" }}>Today, May 17 2024  |  03:24PM</Text>
                </View>
                <View style={styles.image}>
                    <Image source={require("@/assets/images/Rainy.png")} style={{ width: "200", height: "180", objectFit: "contain" }} />
                </View>
                <View style={{ gap: 10, alignItems: "center" }}>
                    <Text style={{ color: "#FFFFFF", fontSize: 64, fontWeight: "bold" }}>18ºC</Text>
                    <Text style={{ color: "#FFFFFF", ...baseStyles.subtitle }}>Rainy</Text>
                    <Text style={{ color: "#FFFFFF", ...baseStyles.text }}>Bring your umbrella, okay?</Text>
                </View>
            </View>

            <ScrollView style={{ ...styles.horizontalScroll }} horizontal showsHorizontalScrollIndicator={false}>
                {
                    Array.from({ length: 7 }).map((_, index) => (
                        <View key={index} style={{ gap: 10, alignItems: "center", marginRight: 20 }}>
                            <View style={{ width: "52", height: "52", padding: 10, backgroundColor: "#F2F4F5", borderRadius: 50, alignItems: "center", justifyContent: "center" }}>
                                <Image source={require("@/assets/images/Rainy.png")} style={{ width: "32", height: "28", objectFit: "contain" }} />
                            </View>
                            <View style={{ gap: 5, alignItems: "center" }}>
                                <Text style={{ color: "#000", fontSize: 18, fontWeight: "bold" }}>Now</Text>
                                <Text style={{ color: "#000", fontWeight: "medium" }}>18ºC</Text>
                            </View>
                        </View>
                    ))
                }
            </ScrollView>
        </View>
    )
}

export default HeroUi
HeroUi.displayName = "HeroUI"

const styles = StyleSheet.create({
    hero: {
        width: "100%",
        height: 500,
        backgroundColor: "#295FB5",
        padding: 25,
        borderRadius: 32
    },
    image: {
        paddingVertical: 35,
        alignItems: "center",
    },
    horizontalScroll: {
        width: "100%",
        paddingTop: 20,
    }
})