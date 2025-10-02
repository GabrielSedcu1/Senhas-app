import { Image, StyleSheet, View } from 'react-native';

export default function App() {

    return (
        <View style={{marginTop: 34}}>
        <Image
        source={require("./src/assets/logo.png")}
        style={styles.logo}
        />
        <Text style={styles.tittle}>20 caracteres</Text>
        </View>

    )
}

const styles = StyleSheet.create({
    container:{
    flex: 1,
    blackgroundColor: "#f3f3ff",
    justifyContent: "center",
    alignItems: "center",



    },
    logo:{
        marginBottom: 60
    }
    
})
