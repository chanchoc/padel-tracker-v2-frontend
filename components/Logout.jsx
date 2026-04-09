import { Modal, Pressable, Text, View } from "react-native";
import { useAuth } from "../hooks/useAuth.js";
import Toast from "react-native-toast-message";
import { useState } from "react";

export function Logout() {
    const [isLoading, setIsLoading] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const { logout } = useAuth();

    const handleLogoutPress = () => {
        setShowConfirm(true);
    };

    const confirmLogout = async () => {
        setShowConfirm(false);
        setIsLoading(true);
        try {
            await logout(true, 500);
        } catch (error) {
            console.error("Logout error:", error);
            Toast.show({
                type: "error",
                text1: "Logout failed",
                text2: "Please try again",
                position: "top",
                visibilityTime: 1500,
            });
        } finally {
            setIsLoading(false);
        }
    };

    const cancelLogout = () => {
        setShowConfirm(false);
    };

    return (
        <>
            <Pressable
                className={`bg-red-600 rounded-full py-4 px-6 ${isLoading ? "bg-red-300" : "active:opacity-70"}`}
                onPress={handleLogoutPress}
                disabled={isLoading}
            >
                <Text className="text-tprimary text-center font-lexend-bold text-xl min-w-[28]">
                    {isLoading ? "Logging out..." : "Logout"}
                </Text>
            </Pressable>
            {showConfirm ? (
                <Modal transparent={true} animationType="fade">
                    <View className="flex-1 bg-black/50 justify-center items-center px-6">
                        <View className="bg-surface rounded-xl p-6 w-full max-w-sm">
                            <Text className="text-xl font-lexend-bold text-primary mb-2">Confirm logout</Text>
                            <Text className="text-tprimary mb-6 font-lexend">Are you sure you want to log out?</Text>
                            <View className="flex-row gap-3">
                                <Pressable
                                    className="flex-1 bg-gray-200 py-3 rounded-lg active:opacity-70"
                                    onPress={cancelLogout}
                                    disabled={isLoading}
                                >
                                    <Text className="text-gray-800 text-center font-lexend-semibold">Cancel</Text>
                                </Pressable>
                                <Pressable
                                    className={`flex-1 bg-red-500 py-3 rounded-lg active:opacity-70 ${
                                        isLoading ? "opacity-50" : ""
                                    }`}
                                    onPress={confirmLogout}
                                    disabled={isLoading}
                                >
                                    <Text className="text-white text-center font-lexend-semibold">
                                        {isLoading ? "Logging out..." : "Logout"}
                                    </Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </Modal>
            ) : null}
        </>
    );
}
