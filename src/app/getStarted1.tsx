import CustomIcon from "@/components/ui/buttons/customIcon"
import AnimatedDots from "@/components/ui/onboarding/AnimatedDots"
import { Ionicons } from "@expo/vector-icons"
import { Image } from "expo-image"
import { useNavigation, useRouter } from "expo-router"
import { useLayoutEffect } from "react"
import { Pressable, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { colors } from "../constants/colours"
import { FontFamily } from "../utils/fontFamily"


const GetStarted1 = () => {
    
        
    const router = useRouter()
    const navigation = useNavigation()

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => <Pressable  onPress={() => router.push("/")}><Ionicons name="arrow-back" size={28} color={colors.DeepGreenCharcoal} /></Pressable>
        })

    }, [navigation])

    return (
        <SafeAreaView className="flex-1 p-8  gap-10">

            <View className="w-full flex-1">
                <Image transition={0} style={{height:"100%", width:"100%"}} contentFit="contain" cachePolicy="memory-disk" source={require("../assets/images/onboarding1.webp")}/>
            </View>

            <View className="gap-2">
                <Text style={{color: colors.softGrayGreen,fontFamily : FontFamily.Lora_700Bold}} className="text-2xl text-center">A moment just for you.</Text>
                <Text style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}} className="text-base text-center">Reflect on how you feel, what happened and what made today yours.</Text>
            </View>
            <View className="flex-row items-center justify-around ">
                    <AnimatedDots currentIndex={0}/>
                    <CustomIcon  onpress={() => router.push("/getStarted2")}> 
                        <Ionicons
                            name="arrow-forward-circle"
                            size={40}
                            color={colors.DeepGreenCharcoal}
                        />
                     </CustomIcon>

            </View>        
           
        </SafeAreaView>
    )
}

export default GetStarted1