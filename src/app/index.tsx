import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, Image, View } from 'react-native';
import "../../global.css"

export default function HomeScreen() {
  return (
      <SafeAreaView className='items-center' >
        <Image source={require("@/assets/images/logo.png")} style={{height: 100, width:100}}/>
        <Text className='text-4xl'>Recurd</Text>
  
      </SafeAreaView>
  );
}
