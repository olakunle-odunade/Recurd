import CustomIcon from "@/components/ui/buttons/customIcon"
import AnimatedDots from "@/components/ui/onboarding/AnimatedDots"
import { colors } from "@/constants/colours"
import { useProfile } from "@/context/profileContext"
import { FontFamily } from "@/utils/fontFamily"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation, useRouter } from "expo-router"
import { useLayoutEffect, useState } from "react"
import { Pressable, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const GetStarted4 = () => {
     const router = useRouter()
     const navigation = useNavigation()
     const { saveName }  = useProfile()


    const [name , setName] = useState("")


    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => <Pressable  onPress={() => router.push("/getStarted3")}><Ionicons name="arrow-back" size={28} color={colors.DeepGreenCharcoal} /></Pressable>
        })

    }, [navigation])


    const handleSubmit = () => {

        router.push("/getStarted4")
        saveName(name)
    }

    const trimmed = name.trim()
    const isValid = trimmed.length >=2




    return(
        <SafeAreaView className="flex-1 px-5 p-8" >

        <View className="flex-1 gap-10 ">
            <View className="gap-2">
                <Text style={{color: colors.softGrayGreen, fontFamily: FontFamily.Lora_700Bold}} className="text-3xl ">Let's make it yours</Text>
                <Text style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}} className="text-base">Your capsule is a personal space. Let's start with a name.</Text>
            </View>

           <View className="items-center">
                <View 
                className="items-center justify-center rounded-full"
                style={{ width: 110, height: 110, backgroundColor: colors.DeepGreenCharcoal + "1A" }}>
                    
                    {trimmed ? 
                    
                        <Text style={{fontFamily: FontFamily.Lora_700Bold,fontSize: 48,color: colors.DeepGreenCharcoal }}>{trimmed[0].toUpperCase()}</Text>:  
                
                        <CustomIcon>
                            <Ionicons name="person-outline" size={50} color={colors.DeepGreenCharcoal}/>
                        </CustomIcon>
                    }
                </View>

           </View>

            <View className="gap-1">
                <Text style={{color: colors.DeepGreenCharcoal, fontFamily: FontFamily.Inter_600SemiBold}} className="text-base mb-2">What Should we call you?</Text>
                <TextInput
                style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}}
                className="border rounded-2xl px-4 h-14" 
                placeholder="enter ur name"
                autoFocus
                placeholderTextColor={colors.mutedGrayGreen}
                value={name}
                onChangeText={(text) => setName(text)}
                autoCorrect={false}
                maxLength={20}
                />
                <Text style={{color: colors.DeepGreenCharcoal, fontFamily: FontFamily.Inter_400Regular}} className="mt-2 text-sm ">You can change this anytime in settings.</Text>

            </View>
         


        </View>


            <View className="flex-row items-center justify-around ">
                <AnimatedDots currentIndex={3}/>
               <CustomIcon disabled={!isValid} onpress={handleSubmit}> 
                <Ionicons
                  name="arrow-forward-circle"
                  size={40}
                  color={isValid? colors.DeepGreenCharcoal: colors.mutedGrayGreen}
                />
                </CustomIcon>
            </View>
        </SafeAreaView>

      
    )
}


export default GetStarted4



