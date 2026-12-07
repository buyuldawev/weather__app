import { StyleSheet, Text, View } from "react-native";

interface IProps {
    variant: "title" | "subtitle";
}

const HeaderUi = ({variant = "title"}: IProps) => {
    return (
        <View style={styles.header}>
            <Text style={variant === "title" ? styles.logo : styles.subtitle}>
                forecazt
            </Text>
            <View style={styles.button}></View>
        </View>
    )
}

export default HeaderUi
HeaderUi.displayName = "HeaderUI"

const styles = StyleSheet.create({
    header: {
        backgroundColor: '#f5f5f5',
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: 'center',
        paddingVertical: 20,
        paddingHorizontal: 17.5,
        marginTop: 30,
    },

    content: {
        flex: 12,
        backgroundColor: 'lightgray',
    },

    button: {
        padding: 20,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },

    logo: {
        fontSize: 28,
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: 20,
        fontWeight: "normal",
    }
});