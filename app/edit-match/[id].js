import { Redirect, useLocalSearchParams } from "expo-router";
import { EditMatch } from "../../components/EditMatch.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { AuthLoading } from "../../components/AuthLoading.jsx";
import { View } from "react-native";

export default function CreateMatchScreen() {
    const { isAuthenticated, isLoading } = useAuth();
    const { id } = useLocalSearchParams();

    if (isLoading) {
        return <AuthLoading />;
    }

    if (!isAuthenticated) {
        return <Redirect href="/auth/login" />;
    }

    return (
        <View style={{ flex: 1 }} collapsable={false}>
            <EditMatch matchId={id} />
        </View>
    );
}
