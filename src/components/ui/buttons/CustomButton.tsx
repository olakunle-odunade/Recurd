import { Pressable, Text } from "react-native"
import { twMerge } from "tailwind-merge"
import { FontFamily } from "../../../../utils/fontFamily"


interface propsType {
    children: string,
    buttonContainer?: string,
    buttonText?: string,
    onPress: () => void
}

const CustomButton = ({children,buttonContainer,buttonText, onPress}: propsType) => {
    return(
        <Pressable onPress={onPress} className={twMerge(`rounded-lg p-3 bg-black ${buttonContainer}`)}>
           <Text style={{fontFamily: FontFamily.Inter_600SemiBold}} className={twMerge(`text-white  ${buttonText}`)}>{children}</Text> 
        </Pressable>
    )
}

export default CustomButton