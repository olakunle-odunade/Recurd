import { Inter_400Regular, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { Lora_400Regular, Lora_700Bold } from "@expo-google-fonts/lora";
import { useFonts } from "expo-font";
import { Stack } from 'expo-router';
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";



import "../../global.css";


SplashScreen.preventAutoHideAsync()

export default function Layout() {

  const [fontLoaded, fontError] = useFonts({
     Lora_400Regular,
      Lora_700Bold,
      Inter_400Regular,
      Inter_600SemiBold
  })

 useEffect(() => {

  if(fontLoaded ){
    SplashScreen.hideAsync()
  }

 }, [fontLoaded, fontError]) 

 if(!fontLoaded && !fontError){
  return null
 }


  return (
    <Stack screenOptions={{
      animation: "none"
    }} >
      <Stack.Screen name='index' options={{
        headerShown: false,
        title: ""
      }} />
      <Stack.Screen name="getStarted1" options={{
        title: "",
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: "#f2f2f2"
        }
      }}  />
     <Stack.Screen name="getStarted2" options={{
       title: "",
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: "#f2f2f2"
        }
      }}  />
     <Stack.Screen name="getStarted3" options={{
        title: "",
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: "#f2f2f2"
        }
      }}  />
    </Stack>
   
  );
}
