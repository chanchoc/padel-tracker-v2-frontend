import { Stack, Redirect } from "expo-router";
import { useAuth } from "../../hooks/useAuth.js";

export default function AuthLayout() {
    const { isAuthenticated, isLoading } = useAuth();

    // If already authenticated, redirect to tabs
    if (!isLoading && isAuthenticated) {
        return <Redirect href="/(tabs)" />;
    }

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: "#12120a" },
                animationEnabled: false,
                animationTypeForReplace: "push",
            }}
        />
    );
}
