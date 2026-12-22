import CustomButton from "@/components/ui/buttons/CustomButton";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import "../../global.css";
import { FontFamily } from "../utils/fontFamily";


export default function HomeScreen() {
    
  const router = useRouter()

  const getStarted = () => {
    router.push("/getStarted1")
  }


  return (
      <SafeAreaView className='flex-1 items-center px-5 pt-8 pb-5 gap-' >
        <View className="w-full flex-1">
            <Image  contentFit="contain" style={{height: "100%", width: "100%"}} cachePolicy="memory-disk" source={require("../assets/images/welcome.webp")} />
        </View> 
        <View className="items-center gap-4">
          <View className="flex-row items-end">
            <Image source={require("../assets/images/logo.png")} style={{height: 40, width:50}}/>
            <Text style={{fontFamily: FontFamily.Lora_700Bold}} className="text-[#82978D]  text-5xl">Recurd</Text>
          </View>
          <Text style={{fontFamily: FontFamily.Inter_400Regular}} className="text-center text-xl text-[#5F6B63]">
            A quiet space to capture your thoughts and preserve everyday moments.
          </Text>
          <CustomButton onPress={getStarted} buttonContainer="bg-[#2F3E36] px-10" >Get Started</CustomButton>
        </View>
      

      
  
      </SafeAreaView>
  );
}
