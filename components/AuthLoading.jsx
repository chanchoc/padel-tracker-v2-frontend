import { View, Image, Text } from "react-native";

export function AuthLoading() {
    return (
        <View className="flex-1 justify-center items-center bg-background">
            <Image source={require("../assets/images/icon.png")} style={{ width: 120, height: 120 }} />
            <Text className="mt-6 text-primary text-2xl text-center font-bold">Loading...</Text>
            <Text className="mt-2 text-primary text-lg text-center">Preparing your matches</Text>
        </View>
    );
}
