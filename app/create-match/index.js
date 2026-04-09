import { Redirect } from "expo-router";
import { CreateMatch } from "../../components/CreateMatch.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { AuthLoading } from "../../components/AuthLoading.jsx";
import { View } from "react-native";

export default function CreateMatchScreen() {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return <AuthLoading />;
    }

    if (!isAuthenticated) {
        return <Redirect href="/auth/login" />;
    }

    return (
        <View style={{ flex: 1 }} collapsable={false}>
            <CreateMatch />
        </View>
    );
}
