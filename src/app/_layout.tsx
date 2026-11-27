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
      Lora_700Bold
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
    <Stack>
      <Stack.Screen name='index' options={{
        headerShown: false,
        title: ""
      }} />
    </Stack>
   
  );
}
