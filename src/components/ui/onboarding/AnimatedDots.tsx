import { View } from "react-native"
import AnimatedDot from "./AnimatedDot"

interface propsType {
    currentIndex : number
}

const AnimatedDots = ({currentIndex} : propsType) => {


    return (
        <View className="flex-row gap-2">
            {Array.from({ length: 4 }).map((_,index) =>  <AnimatedDot active={currentIndex == index} key={index} /> )}
        </View>

    )
}

export default AnimatedDots