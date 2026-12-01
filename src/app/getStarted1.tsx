import CustomIcon from "@/components/ui/buttons/customIcon"
import AnimatedDots from "@/components/ui/onboarding/AnimatedDots"
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../../constants/colours"
import { FontFamily } from "../../utils/fontFamily"


const GetStarted1 = () => {

    const router = useRouter()

    function back(){
        router.push("/")
    }

    function next(){
        router.push("/getStarted2")
    }

    return (
        <SafeAreaView>
            <View>
                 <Text style={{color: colors.softGrayGreen,fontFamily : FontFamily.Lora_700Bold}} className="text-2xl">A moment just for you.</Text>
                 <Text style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}} className="text-lg">Reflect on how you feel, what happened and what made today yours.</Text>
            </View>
            <View className="flex-row items-center gap-10">
                 <AnimatedDots currentIndex={0}/>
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