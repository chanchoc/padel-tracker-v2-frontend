import { Stack } from "expo-router";
import { AuthProvider } from "../contexts/AuthContext.js";
import { StatusBar } from "expo-status-bar";
import Toast from "react-native-toast-message";
import { MatchesProvider } from "../contexts/MatchesContext.js";
import { PlayersProvider } from "../contexts/PlayersContext.js";
import { useFonts } from "expo-font";
import { AuthLoading } from "../components/AuthLoading.jsx";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "../global.css";

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
    const isLightScreen = false;

    const [fontsLoaded, fontError] = useFonts({
        "Lexend-Light": require("../assets/fonts/Lexend-Light.ttf"),
        "Lexend-Regular": require("../assets/fonts/Lexend-Regular.ttf"),
        "Lexend-Medium": require("../assets/fonts/Lexend-Medium.ttf"),
        "Lexend-SemiBold": require("../assets/fonts/Lexend-SemiBold.ttf"),
        "Lexend-Bold": require("../assets/fonts/Lexend-Bold.ttf"),
        FontAwesome: require("../assets/fonts/FontAwesome.ttf"),
    });

    useEffect(() => {
        if (fontsLoaded || fontError) {
            SplashScreen.hideAsync().catch(() => {});
        }
    }, [fontsLoaded, fontError]);

    if (!fontsLoaded && !fontError) {
        return <AuthLoading />;
    }

    return (
        <SafeAreaProvider>
            <AuthProvider>
                <MatchesProvider>
                    <PlayersProvider>
                        <StatusBar style={isLightScreen ? "dark" : "light"} />
                        <Stack
                            screenOptions={{
                                headerShown: false,
                                contentStyle: { backgroundColor: "#12120a" },
                                animation: "none",
                            }}
                        />
                        <Toast />
                    </PlayersProvider>
                </MatchesProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}
