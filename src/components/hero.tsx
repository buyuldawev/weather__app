import { baseStyles } from "@/app/_base"
import { Image, StyleSheet, Text, View } from "react-native"

const HeroUi = () => {
    return (
        <>
            <View style={{ ...styles.hero }}>
                <View style={{ gap: 5 }}>
                    <Text style={{ ...baseStyles.subtitle, color: "#FFFFFF" }}>Yogyakarta</Text>
                    <Text style={{ ...baseStyles.text, color: "#FFFFFF" }}>Today, May 17 2024  |  03:24PM</Text>
                </View>
                <View style={styles.image}>
                    <Image source={require("@/assets/images/Rainy.png")} style={{width: "200", height: "180", objectFit: "contain"}} />
                </View>
                <View style={{ gap: 10, alignItems: "center" }}>
                    <Text style={{color: "#FFFFFF", fontSize: 64, fontWeight: "bold"}}>18ºC</Text>
                    <Text style={{color: "#FFFFFF", ...baseStyles.subtitle}}>Rainy</Text>
                    <Text style={{color: "#FFFFFF", ...baseStyles.text}}>Bring your umbrella, okay?</Text>
                </View>
            </View>
            <View>
                
            </View>
        </>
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

})