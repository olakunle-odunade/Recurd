import CustomIcon from "@/components/ui/buttons/customIcon"
import AnimatedDots from "@/components/ui/onboarding/AnimatedDots"
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../../constants/colours"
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
        <SafeAreaView>
            <Text style={{color: colors.softGrayGreen, fontFamily: FontFamily.Lora_700Bold}} className="text-2xl" >Your thoughts, without judgment.</Text>
            <Text style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}} className="text-lg">Write freely, express how you feel, and let your thoughts find a place without worrying about getting the words right.</Text>
            <View className="flex-row items-center gap-10">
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