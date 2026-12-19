import { type ReactNode } from "react"
import { Pressable } from "react-native"

interface propsType {
    children : ReactNode,
    onpress?: () => void
}
const customIcon = ({children, onpress} : propsType) => {
    return (
        <Pressable onPress={onpress}>
            {children}
        </Pressable>
    )
}


export default customIcon