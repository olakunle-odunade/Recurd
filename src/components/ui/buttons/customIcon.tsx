import { type ReactNode } from "react"
import { Pressable } from "react-native"

interface propsType {
    children : ReactNode,
    onpress?: () => void,
    disabled?: boolean
}
const customIcon = ({children, onpress, disabled} : propsType) => {
    return (
        <Pressable disabled={disabled} onPress={onpress}>
            {children}
        </Pressable>
    )
}


export default customIcon