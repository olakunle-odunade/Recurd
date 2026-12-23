import { ProfileContextProvider } from "@/context/profileContext";
import { AppAssetsProvider } from "@/providers/AppAssetsProvider";
import { Stack } from 'expo-router';
import * as SplashScreen from "expo-splash-screen";
import "../../global.css";
import { indexStyle, onboardingStyle } from "../utils/headerStyles";




SplashScreen.preventAutoHideAsync()




export default function Layout() {

      return (
        <AppAssetsProvider>
          <ProfileContextProvider>
             <Stack screenOptions={{
                animation: "none",
              }} >
                <Stack.Screen name='index' options={indexStyle}/>
                <Stack.Screen name="getStarted1" options={onboardingStyle} />
                <Stack.Screen name="getStarted2" options={onboardingStyle} />
                <Stack.Screen name="getStarted3" options={onboardingStyle}  />
                <Stack.Screen name="getStarted4"  options={onboardingStyle}/>
                <Stack.Screen name="(tabs)" options={indexStyle} />
              </Stack>

          </ProfileContextProvider>
             
        </AppAssetsProvider>

   
  );
}

