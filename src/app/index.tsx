import Welcome from "@/assets/images/Welcome.svg";
import CustomButton from "@/components/ui/CustomButton";
import { Image, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import "../../global.css";

export default function HomeScreen() {
  return (
      <SafeAreaView className='flex-1 items-center' >
        <View className="flex-row items-end pt-20">
          <Image source={require("@/assets/images/logo.png")} style={{height: 40, width:50}}/>
          <Text style={{fontFamily: "Lora_700Bold"}} className="text-[#82978D]  text-5xl">Recurd</Text>
        </View>
        
        <View className="w-full flex-1 ">
            <Welcome width="100%" height="100%" />
        </View>

     
        <View className="items-center pb-6 px-5">
          <Text className="text-center mb-20  text-[18px] text-[#5F6B63] mb-10 ">
            A quiet space to capture your thoughts and
            preserve everyday moments.
          </Text>
          <CustomButton buttonContainer="bg-[#2F3E36] px-10">Get Started</CustomButton>
        </View>
       

  

      </SafeAreaView>
  );
}
