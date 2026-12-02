import CustomIcon from "@/components/ui/buttons/customIcon"
import AnimatedDots from "@/components/ui/onboarding/AnimatedDots"
import { Ionicons } from "@expo/vector-icons"
import { Image } from "expo-image"
import { useRouter } from "expo-router"
import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../../constants/colours"
import { onboarding2 } from "../../constants/images"
import { FontFamily } from "../../utils/fontFamily"

const GetStarted2 = () => {

    const router = useRouter()

    function back(){
        router.push("/getStarted1")
    }
    function next(){
        router.push("/getStarted3")
    }
    return (
        <SafeAreaView className="flex-1 p-10 gap-10">
            <View className="w-full flex-1 ">
                <Image style={{height:"100%", width:"100%"}} source={onboarding2}/>
            </View>
            
            <View>
                <Text style={{color: colors.softGrayGreen, fontFamily: FontFamily.Lora_700Bold}} className="text-2xl text-center" >Your thoughts, without judgment.</Text>
                <Text style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}} className="text-lg text-center">Write freely, express how you feel, and let your thoughts find a place without worrying about getting the words right.</Text>
            </View>
            <View className="flex-row items-center justify-around ">
                <AnimatedDots currentIndex={1}/>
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

export default GetStarted2