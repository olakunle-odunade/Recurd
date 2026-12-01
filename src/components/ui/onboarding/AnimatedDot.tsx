import { View } from "react-native"
import { colors } from "../../../../constants/colours"


interface propsType {
    active: boolean
}


const AnimatedDot = ({active} : propsType ) => {

    
    
    return(
        <View style={{backgroundColor: colors.softGrayGreen }} className={`h-3 rounded-md ${active ? "w-10 bg-green-500" : "w-5 bg-red-500"}`}>

        </View>

    )
}

export default AnimatedDot