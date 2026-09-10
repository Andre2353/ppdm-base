import{SafeAreaView} from "react-native-safe-area-context"
import { ScrollView, Text, View } from 'react-native';
import { CardProduct } from "./components/CardProducts";

export default function App() {
  return (
   <SafeAreaView>
       <CardProduct/>
   </SafeAreaView>
  );
}


