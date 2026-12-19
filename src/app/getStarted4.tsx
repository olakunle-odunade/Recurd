import CustomIcon from "@/components/ui/buttons/customIcon"
import AnimatedDots from "@/components/ui/onboarding/AnimatedDots"
import { colors } from "@/constants/colours"
import { FontFamily } from "@/utils/fontFamily"
import { Ionicons } from "@expo/vector-icons"
import { useNavigation, useRouter } from "expo-router"
import { useLayoutEffect, useState } from "react"
import { Pressable, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

const GetStarted4 = () => {
     const router = useRouter()
    const navigation = useNavigation()


    const [name , setName] = useState("")


       useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => <Pressable  onPress={() => router.push("/getStarted3")}><Ionicons name="arrow-back" size={28} color={colors.DeepGreenCharcoal} /></Pressable>
        })

    }, [navigation])


    return(
        <SafeAreaView className="flex-1 px-5 p-10" >

        <View className="flex-1 ">
            <Text style={{color: colors.softGrayGreen, fontFamily: FontFamily.Lora_700Bold}} className="text-3xl">Let's make it yours</Text>
            <Text style={{color: colors.mutedGrayGreen, fontFamily: FontFamily.Inter_400Regular}}className="text-lg">Your capsule is a personal space. Let's start with a name.</Text>


           <View className="items-center">
              <CustomIcon >
                <Ionicons name="person-circle-outline" size={120}/>
            </CustomIcon>

           </View>
          
            <Text className="text-md mb-2">What Should we call you?</Text>
            <TextInput
             className="border rounded-2xl px-4 h-14 " 
             placeholder="enter ur name"
             placeholderTextColor={colors.mutedGrayGreen}
             value={name}
             onChangeText={(text) => setName(text)}
             autoCorrect={false}
             maxLength={20}
             />
            <Text className="mt-2 text-xs ">You can change this anytime in settings.</Text>


        </View>

            <View className="flex-row items-center justify-around ">
                <AnimatedDots currentIndex={3}/>
               <CustomIcon  onpress={() => router.push("/getStarted4")}> 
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


export default GetStarted4



// I would use the serif heading style from the app's editorial identity, while the supporting description remains sans-serif.
// Profile photo
// - Circular avatar, approximately 100–120px.
// - Neutral placeholder icon.
// - Small camera/edit button positioned on the avatar.
// - Photo is optional.


// Name field
// What should we call you?
// Enter your name

// Your name is used to personalize your journal.
// Primary CTA
// Continue

// - Disabled until a valid name is entered.
// - Enabled state uses Deep Forest.
// - Full width.
// - 56px height.
// - 16px corner radius.