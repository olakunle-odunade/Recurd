import CustomIcon from "@/components/ui/buttons/customIcon"
import AnimatedDots from "@/components/ui/onboarding/AnimatedDots"
import { Ionicons } from "@expo/vector-icons"
import { Image } from "expo-image"
import { useRouter } from "expo-router"
import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../../constants/colours"
import { onboarding3 } from "../../constants/images"
import { FontFamily } from "../../utils/fontFamily"

const GetStarted1 = () => {

    const router = useRouter()

    const next = () => {
        router.push("/")
    }

    return (
        <SafeAreaView className="flex-1 p-10 gap-10">
            <View className="w-full flex-1 ">
                <Image style={{height:"100%", width:"100%"}} source={onboarding3} contentFit="contain"/>
            </View>
            <View>
              <Text style={{color: colors.softGrayGreen, fontFamily: FontFamily.Lora_700Bold}} className="text-2xl text-center">Your life, in little chapters.</Text>
              <Text style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}} className="text-lg text-center"> Build a personal collection of moments you can revisit anytime.</Text>
            </View>
                      
          <View className="flex-row items-center justify-around ">
            <AnimatedDots currentIndex={2}/>
              <CustomIcon  onpress={next}> 
                <Ionicons
                  name="arrow-forward-circle"
                  size={36}
                  color={colors.DeepGreenCharcoal}
                />
            </CustomIcon>

          </View>
            
            
        </SafeAreaView>
    )
}

export default GetStarted1