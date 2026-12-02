import CustomButton from "@/components/ui/buttons/CustomButton";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { welcome } from "../../constants/images";
import "../../global.css";
import { FontFamily } from "../../utils/fontFamily";

export default function HomeScreen() {

  const router = useRouter()

  const getStarted = () => {
    router.push("/getStarted1")
  }


  return (
      <SafeAreaView className='flex-1 items-center' >
        <View className="flex-row items-end pt-20">
          <Image source={require("@/assets/images/logo.png")} style={{height: 40, width:50}}/>
          <Text style={{fontFamily: FontFamily.Lora_700Bold}} className="text-[#82978D]  text-5xl">Recurd</Text>
        </View>
        
        <View className="w-full flex-1 ">
            <Image  contentFit="contain" style={{height: "100%", width: "100%"}} source={welcome} />
        </View>

     
        <View className="items-center pb-6 px-5">
          <Text style={{fontFamily: FontFamily.Inter_400Regular}} className="text-center mb-20  text-xl  text-[#5F6B63] mb-10 ">
            A quiet space to capture your thoughts and preserve everyday moments.
          </Text>
          <CustomButton onPress={getStarted} buttonContainer="bg-[#2F3E36] px-10" >Get Started</CustomButton>
        </View>
  
      </SafeAreaView>
  );
}
