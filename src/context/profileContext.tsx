import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";


interface ProfileContextType {
    name : string | null,
    loaded : boolean,
    saveName : (name: string) => Promise<void>

}

interface ProviderProps {
    children : ReactNode
}


export const ProfileContext = createContext<ProfileContextType |  null>(null)


export const ProfileContextProvider : React.FC<ProviderProps> = ({children}) => {

    const [name , setName] = useState<string| null>(null)
    const [loaded , setLoaded] = useState<boolean>(false)

    const NAME_KEY = "NAME_KEY"  


    useEffect(() => {
        
        const getName = async () => {
            try {
                const storedName = await AsyncStorage.getItem(NAME_KEY)
                setName(storedName)

            }catch(e){
                console.warn(e)
            }finally{
                setLoaded(true)
            }

        }
      getName()
       
    }, [])

    const saveName = async (name : string) => {
        

        const trimmedName = name.trim()

       try{
         await AsyncStorage.setItem(NAME_KEY, trimmedName )
         setName(trimmedName)

        
       }catch(e){
        console.log("error saving profile", e)

       }
    }

    const value : ProfileContextType = { name , loaded , saveName}



    return (
        <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>

    )


}
  

export const useProfile = () => {

    const context = useContext(ProfileContext)

    if(!context) throw new Error("UserProfile must be used within profile provider")

    return context

}