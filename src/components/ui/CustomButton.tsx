import { Pressable, Text } from "react-native"
import { twMerge } from "tailwind-merge"


interface propsType {
    children: string,
    buttonContainer?: string,
    buttonText?: string
}

const CustomButton = ({children,buttonContainer,buttonText}: propsType) => {
    return(
        <Pressable className={twMerge(`rounded-lg p-3 bg-black ${buttonContainer}`)}>
           <Text className={twMerge(`text-white ${buttonText}`)}>{children}</Text> 
        </Pressable>
    )
}

export default CustomButton