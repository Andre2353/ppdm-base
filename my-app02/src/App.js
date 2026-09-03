
import { Text, View, Image, TextInput, Button, Touchable, TouchableOpacity, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import usuario from './assets/usuario.jpg'
import { styles } from './style';
export default function App() {
  return (
    <SafeAreaView>
      <ScrollView>
        {/* exemplo 01 */}
        {/* <Text>Email:</Text>
    <TextInput placeholder='Digite aqui'/>
    {/* é um input para vc colocar oq quiser  */}
        {/* <TextInput placeholder='Digite sua senha' secureTextEntry={true}/> */}
        {/* é um BulTão que esta vermelho vc tem importar ele não é trãoo indicado*/}
        {/* <Button title='clique aqui' color="red"/> */}
        {/* TouchableOpacity é um botão sem bordas oq facilita na estilização */}
        {/* muito mais ultilizado  */}
        {/* <TouchableOpacity>
      <Text>Clique aqui </Text>
    </TouchableOpacity> */}
        {/* esse daqui é pelado vem sem nada pronto pra estilizar */}
        {/* <Pressable>
      <Text> clique aqui</Text>
    </Pressable>  */}
        {/* Exemplo 02 */}
        {/* <Image source ={usuario}/>
      <View>
        <Text>Nome</Text>
        <TextInput placeholder='Nome ....... '/>
      </View>
      <View>
        <Text>Email</Text>
        <TextInput placeholder='Email ........'/>
      </View>
      <View>
        <Text> Senha</Text>
        <TextInput placeholder ='Senha ......' secureTextEntry ={true}/>
      </View>
      <View>
        <Button title='clique aqui ' color="black"/>
      </View> */}
        {/* Exemplo 03 */}
        {/* <Image source ={usuario}/>
      <View>
        <Text>Nome: </Text>
        <Text> mc Love</Text>
      </View>
      <View>
        <Text>Email</Text>
       <Text>mc_LOve@gmail</Text>
      </View>
      <View>
         <Button title='Editar perfil ' color="blue"/>
        <Button title='Sair ' color="red"/>

      </View> */}
        {/*  */}
        <Text style={styles.paragrafo}> Isso é um paragrafo </Text>

      </ScrollView>

    </SafeAreaView>

  );
}


