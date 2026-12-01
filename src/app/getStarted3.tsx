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

    const next = () => {
        router.push("/")
    }

    return (
        <SafeAreaView>
            <Text style={{color: colors.softGrayGreen, fontFamily: FontFamily.Lora_700Bold}} className="text-2xl">Your life, in little chapters.</Text>
            <Text style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}} className="text-lg"> Build a personal collection of moments you can revisit anytime.</Text>
          
          <View className="flex-row items-center gap-10">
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