
import { Text, View,Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import canudos from './assets/canudos.jpg'
export default function App() {
  return (
    <SafeAreaView>
      <View>
        <Image source ={canudos}/>
    <Text>getulinho</Text>
    <Text>getulinho foi o 17 presedente brasileiro onde criou muitos diretos e tambem era meio facista </Text>
   </View>
    </SafeAreaView>
   
  );
}


