import { ScrollView, View } from "react-native";
import { Profile } from "../../components/Profile.jsx";
import { Logout } from "../../components/Logout.jsx";

export default function ProfileTab() {
    return (
        <ScrollView className="flex-1 bg-background px-6">
            <Profile />
            <View className="flex-1 w-full h-px bg-divider mb-6" />
            <View className="flex-1 items-center justify-center">
                <Logout />
            </View>
        </ScrollView>
    );
}
