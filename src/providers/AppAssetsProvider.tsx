
import { Inter_400Regular, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { Lora_400Regular, Lora_700Bold } from "@expo-google-fonts/lora";
import { useFonts } from "expo-font";
import { Image } from "expo-image";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState, type ReactNode } from "react";

type Props = {
    children: ReactNode;
};

export const AppAssetsProvider = ({ children }: Props) => {

    const [imagesLoaded, setImagesLoaded] = useState(false);

    const [fontsLoaded, fontError] = useFonts({
        Lora_400Regular,
        Lora_700Bold,
        Inter_400Regular,
        Inter_600SemiBold,
    });

    useEffect(() => {
        async function loadImages() {
            try {
                await Promise.all([
                    Image.loadAsync(require("../assets/images/onboarding1.webp")),
                    Image.loadAsync(require("../assets/images/onboarding2.webp")),
                    Image.loadAsync(require("../assets/images/onboarding3.webp")),
                    Image.loadAsync(require("../assets/images/welcome.webp")),
                ]);
            } catch (error) {
                console.warn(error);
            } finally {
                setImagesLoaded(true);
            }
        }

        loadImages();
    }, []);

    const ready = imagesLoaded && (fontsLoaded || fontError !== null);

    useEffect(() => {
        if (ready) {
            SplashScreen.hideAsync();
        }
    }, [ready]);

    if (!ready) return null;

    return <>{children}</>;
};
