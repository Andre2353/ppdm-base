import {View,Image,Text,Pressable} from "react-native"
import monster from "../../assets/monster.png"
import { styles } from "./style";
export const CardProduct = () => {
    return(
        <View style ={styles.conteinerCard}>
            <Image source={monster} />
            <Text style = {styles.textTItle}> Energético moster</Text>
            <Pressable style = {styles.btnCard}>
                <Text style={styles.textTItle}>Compre Agora</Text>
            </Pressable>
        </View>
    );
}