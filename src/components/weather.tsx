import { baseStyles } from "@/app/_base"
import { Image, Text, View } from "react-native"

const WeatherUi = () => {
    return (
        <View style={{...baseStyles.section}}>
            <Text style={{...baseStyles.subtitle}}>Weather</Text>
            <View style={{flexDirection: "row", gap: 15, paddingVertical: 20, flexWrap: "wrap", justifyContent: "space-between"}}>
                <View style={{width:"45%", flexDirection: "row", gap: 10}}>
                    <View style={{width: 36, height: 36, borderRadius: 50, alignItems: "center", justifyContent: "center", backgroundColor: "#F2F4F5"}}>
                        <Image source={require("@/assets/images/Rainy.png")} style={{ width: "24", height: "24", objectFit: "contain" }} />
                    </View>
                    <View>
                        <Text style={{...baseStyles.text, color: "#E3E5E5", fontSize: 14}}>Precipitation</Text>
                        <Text style={{...baseStyles.text, fontWeight: "500"}}>70%</Text>
                    </View>
                </View>
                <View style={{width:"45%", flexDirection: "row", gap: 10}}>
                    <View style={{width: 36, height: 36, borderRadius: 50, alignItems: "center", justifyContent: "center", backgroundColor: "#F2F4F5"}}>
                        <Image source={require("@/assets/images/Rainy.png")} style={{ width: "24", height: "24", objectFit: "contain" }} />
                    </View>
                    <View>
                        <Text style={{...baseStyles.text, color: "#E3E5E5", fontSize: 14}}>Humidity</Text>
                        <Text style={{...baseStyles.text, fontWeight: "500"}}>57%</Text>
                    </View>
                </View>
                <View style={{width:"45%", flexDirection: "row", gap: 10}}>
                    <View style={{width: 36, height: 36, borderRadius: 50, alignItems: "center", justifyContent: "center", backgroundColor: "#F2F4F5"}}>
                        <Image source={require("@/assets/images/Rainy.png")} style={{ width: "24", height: "24", objectFit: "contain" }} />
                    </View>
                    <View>
                        <Text style={{...baseStyles.text, color: "#E3E5E5", fontSize: 14}}>Feels like</Text>
                        <Text style={{...baseStyles.text, fontWeight: "500"}}>36º</Text>
                    </View>
                </View>
                <View style={{width:"45%", flexDirection: "row", gap: 10}}>
                    <View style={{width: 36, height: 36, borderRadius: 50, alignItems: "center", justifyContent: "center", backgroundColor: "#F2F4F5"}}>
                        <Image source={require("@/assets/images/Rainy.png")} style={{ width: "24", height: "24", objectFit: "contain" }} />
                    </View>
                    <View>
                        <Text style={{...baseStyles.text, color: "#E3E5E5", fontSize: 14}}>Wind</Text>
                        <Text style={{...baseStyles.text, fontWeight: "500"}}>10 km/h</Text>
                    </View>
                </View>
                <View style={{width:"45%", flexDirection: "row", gap: 10}}>
                    <View style={{width: 36, height: 36, borderRadius: 50, alignItems: "center", justifyContent: "center", backgroundColor: "#F2F4F5"}}>
                        <Image source={require("@/assets/images/Rainy.png")} style={{ width: "24", height: "24", objectFit: "contain" }} />
                    </View>
                    <View>
                        <Text style={{...baseStyles.text, color: "#E3E5E5", fontSize: 14}}>Visibility</Text>
                        <Text style={{...baseStyles.text, fontWeight: "500"}}>23</Text>
                    </View>
                </View>
                <View style={{width:"45%", flexDirection: "row", gap: 10}}>
                    <View style={{width: 36, height: 36, borderRadius: 50, alignItems: "center", justifyContent: "center", backgroundColor: "#F2F4F5"}}>
                        <Image source={require("@/assets/images/Rainy.png")} style={{ width: "24", height: "24", objectFit: "contain" }} />
                    </View>
                    <View>
                        <Text style={{...baseStyles.text, color: "#E3E5E5", fontSize: 14}}>UV Index</Text>
                        <Text style={{...baseStyles.text, fontWeight: "500"}}>1</Text>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default WeatherUi
WeatherUi.displayName = "WeatherUI"
